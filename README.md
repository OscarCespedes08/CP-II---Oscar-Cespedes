

- Destructuración
    - brand
        - const {brand} = props;

# Evento
- onClick -> clic del usuario
- onChange -> cuando escribe en un input
- onSubmit -> cuando envia un formulario
- onKeyDown -> pulsa una tecla
- onMouseEnter -> pasa el mouse 


<button onClick="hacerAlgo()"></button>
<button onClick=(hacerAlgo)></button>

- useState -> hook
- Crear una variable de estado
- Crea una funcion para actualizar algo
- Le dice a React: "cuando cambiar"

const [valor, setValor] = useState(valorInicial);
const [contador, setContador] = useState(0);

- contador -> valor actual
- setContador -> funcion que actualiza
- 0 -> valor inicial

