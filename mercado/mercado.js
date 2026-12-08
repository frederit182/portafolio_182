import { computed, createApp, h, ref } from 'vue';
import { readStorage, writeStorage } from '../storage.js';

const catalog = [
  { id: 'cuaderno', name: 'Cuaderno punteado', category: 'Papel', price: 24000, icon: '▤' },
  { id: 'lapices', name: 'Lápices de grafito', category: 'Escritura', price: 12000, icon: '✎' },
  { id: 'agenda', name: 'Agenda semanal', category: 'Organización', price: 32000, icon: '▦' },
  { id: 'bloc', name: 'Bloc de notas', category: 'Papel', price: 14000, icon: '▥' },
  { id: 'marcadores', name: 'Marcadores pastel', category: 'Escritura', price: 18000, icon: '✐' },
  { id: 'carpeta', name: 'Carpeta de archivo', category: 'Organización', price: 16000, icon: '▰' },
];
const categories = [...new Set(catalog.map(product => product.category))];
const currency = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
const key = 'portafolio-mercado-v1';
const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

const ProductCard = {
  props: { product: { type: Object, required: true } },
  emits: ['add'],
  setup(props, { emit }) {
    return () => {
      const product = props.product;
      return h('article', { class: 'product' }, [
        h('div', { class: 'product-icon', 'aria-hidden': 'true' }, product.icon),
        h('h3', product.name),
        h('p', { class: 'muted' }, product.category),
        h('strong', currency.format(product.price)),
        h('button', { 'aria-label': `Agregar ${product.name} al carrito`, onClick: () => emit('add', product) }, 'Agregar al carrito'),
      ]);
    };
  },
};

createApp({
  setup() {
    const query = ref('');
    const category = ref('');
    const sort = ref('');
    const cart = ref(readStorage(key, {}));
    const notice = ref('');
    const cartTitle = ref(null);

    const products = computed(() => {
      const term = normalize(query.value.trim());
      const matches = catalog.filter(product => (!category.value || product.category === category.value) && normalize(product.name).includes(term));
      if (sort.value === 'low') matches.sort((a, b) => a.price - b.price);
      if (sort.value === 'high') matches.sort((a, b) => b.price - a.price);
      return matches;
    });
    const lines = computed(() => catalog.filter(product => cart.value[product.id] > 0));
    const units = computed(() => lines.value.reduce((sum, product) => sum + cart.value[product.id], 0));
    const total = computed(() => lines.value.reduce((sum, product) => sum + product.price * cart.value[product.id], 0));

    function changeQuantity(product, delta) {
      const quantity = (cart.value[product.id] || 0) + delta;
      if (quantity <= 0) delete cart.value[product.id];
      else cart.value[product.id] = quantity;
      notice.value = writeStorage(key, cart.value)
        ? `${product.name}: ${Math.max(0, quantity)} en el carrito.`
        : 'El navegador no pudo guardar el cambio.';
      if (quantity <= 0) cartTitle.value.focus();
    }

    function emptyCart() {
      cart.value = {};
      notice.value = writeStorage(key, {}) ? 'Carrito vaciado.' : 'El navegador no pudo guardar el cambio.';
      cartTitle.value.focus();
    }

    function filterField(label, control) {
      return h('label', { class: 'field' }, [label, control]);
    }

    function select(value, options) {
      return h('select', { value: value.value, onChange: event => { value.value = event.target.value; } },
        options.map(([key, label]) => h('option', { value: key }, label)));
    }

    return () => [
      h('section', { class: 'panel', 'aria-labelledby': 'catalogo' }, [
        h('h2', { id: 'catalogo' }, 'Catálogo'),
        h('div', { class: 'controls' }, [
          filterField('Buscar producto', h('input', { type: 'search', placeholder: 'Ej. Cuaderno', value: query.value, onInput: event => { query.value = event.target.value; } })),
          filterField('Categoría', select(category, [['', 'Todas'], ...categories.map(item => [item, item])])),
          filterField('Orden', select(sort, [['', 'Destacados'], ['low', 'Menor precio'], ['high', 'Mayor precio']])),
        ]),
        h('p', { class: 'empty', role: 'status' }, products.value.length === 1 ? '1 producto' : `${products.value.length} productos`),
        products.value.length
          ? h('div', { class: 'products' }, products.value.map(product => h(ProductCard, { key: product.id, product, onAdd: item => changeQuantity(item, 1) })))
          : h('p', { class: 'empty' }, 'No hay coincidencias. Prueba con otra palabra o categoría.'),
      ]),
      h('section', { class: 'panel', 'aria-labelledby': 'carrito' }, [
        h('h2', { id: 'carrito', tabindex: -1, ref: cartTitle }, `Carrito (${units.value})`),
        lines.value.length ? h('ul', { class: 'rows' }, lines.value.map(product => h('li', { class: 'row cart', key: product.id }, [
          h('div', [h('strong', product.name), h('p', `${cart.value[product.id]} × ${currency.format(product.price)}`)]),
          h('div', { class: 'actions' }, [
            h('button', { class: 'subtle', 'aria-label': `Quitar una unidad de ${product.name}`, onClick: () => changeQuantity(product, -1) }, '−'),
            h('button', { class: 'subtle', 'aria-label': `Sumar una unidad de ${product.name}`, onClick: () => changeQuantity(product, 1) }, '+'),
          ]),
        ]))) : h('p', { class: 'empty' }, 'Todavía no hay productos en el carrito.'),
        h('p', { class: 'cart-total' }, `Total estimado: ${currency.format(total.value)} COP`),
        lines.value.length > 0 && h('div', { class: 'controls' }, [h('button', { class: 'subtle', onClick: emptyCart }, 'Vaciar carrito')]),
        h('p', { class: 'status', role: 'status' }, notice.value),
      ]),
    ];
  },
}).mount('#app');
