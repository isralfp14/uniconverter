function createConverter(selector, config) {
    const root = document.querySelector(selector);
    let fromUnit = config.units[0]; //Por defecto la unidad base
    let toUnit = config.units[1]; //Por defecto la segunda unidad base

    // Contenedor principal
    const mainRow = document.createElement("div");
    mainRow.className = 'flex items-start justify-center gap-3';

    root.appendChild(mainRow);

    // Caja gris
    const grayBox = document.createElement('div');
    grayBox.className = 'flex items-start gap-4 bg-neutral-200 rounded-2xl p-4';

    // Input izquierdo -  Usuario
    const inputLeft = document.createElement('input');
    inputLeft.type = 'number';
    inputLeft.value = '1';
    inputLeft.step = 'any';
    inputLeft.className = 'w-36 sm:w-56 rounded-2xl bg-white border border-neutral-300 px-4 py-3 text-lg outline-none focus:border-neutral-500';

    const labelLeft = document.createElement('span');
    labelLeft.className = 'text-sm text-neutral-500 px-2';
    labelLeft.textContent = fromUnit.label;

    const colLeft = document.createElement('div');
    colLeft.className = 'flex flex-col gap-1';
    colLeft.appendChild(inputLeft);
    colLeft.appendChild(labelLeft);

    // Input derecho - resultado
    const inputRight = document.createElement('input');
    inputRight.type = 'number';
    inputRight.readOnly = true;
    inputRight.className = inputLeft.className;

    const labelRight = document.createElement('span');
    labelRight.className = 'text-sm text-neutral-500 px-2';
    labelRight.textContent = toUnit.label;

    const colRight = document.createElement('div');
    colRight.className = 'flex flex-col gap-1';
    colRight.appendChild(inputRight);
    colRight.appendChild(labelRight);

    // Boton de intercambio
    const swapBtn = document.createElement('button');
    swapBtn.type = 'button';
    swapBtn.className = 'mt-1 w-12 h-12 shrink-0 rounded-full bg-white border border-neutral-300 flex items-center justify-center hover:bg-neutral-100';
    swapBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 3 4 7l4 4"/><path d="M4 7h16"/>
        <path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>
        </svg>
        `;

    // Ensamblar todo en la caja gris
    grayBox.appendChild(colLeft);
    grayBox.appendChild(swapBtn);
    grayBox.appendChild(colRight);

    // mainRow.appendChild(grayBox);

    // Botonera para convertir
    const actionsRow = document.createElement('div');
    actionsRow.className = 'flex items-center gap-3';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.textContent = 'Reset';
    resetBtn.className = 'px-5 py-2.5 rounded-xl bg-neutral-200 text-neutral-900 font-semibold border border-neutral-300 cursor-pointer transition hover:bg-neutral-300 active:scale-95';

    const convertBtn = document.createElement('button');
    convertBtn.type = 'button';
    convertBtn.textContent = 'Convertir';
    convertBtn.className = 'px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold cursor-pointer transition hover:bg-emerald-700 active:scale-95';

    actionsRow.appendChild(resetBtn);
    actionsRow.appendChild(convertBtn);

    const centerCol = document.createElement('div');
    centerCol.className = 'flex flex-col items-end gap-3';
    centerCol.appendChild(grayBox);
    centerCol.appendChild(actionsRow);

    const leftMenu = createUnitMenu('text-red-600', 'left-0', function (unit) {
        fromUnit = unit;
        calculate();
    });

    const rightMenu = createUnitMenu('text-blue-600', 'right-0', function (unit) {
        toUnit = unit;
        calculate();
    });

    // Ensamblar toda la caja
    mainRow.appendChild(leftMenu.container);
    mainRow.appendChild(centerCol);
    mainRow.appendChild(rightMenu.container);

    // CALCULAR 

    function calculate() {
        labelLeft.textContent = fromUnit.label;
        labelRight.textContent = toUnit.label;

        const value = parseFloat(inputLeft.value);
        if (isNaN(value)) {
            inputRight.value = '';
            return;
        }

        let result;
        if (config.convert) {
            // Para el caso de temperatura
            result = config.convert(value, fromUnit, toUnit);
        }
        else {
            result = (value * fromUnit.factor) / toUnit.factor;
        }

        inputRight.value = Math.round(result * 1000000) / 1000000;

    }
    // Eventos de botones
    convertBtn.addEventListener("click", calculate);

    inputLeft.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') calculate();
    });

    resetBtn.addEventListener("click", function () {
        inputLeft.value = '';
        inputRight.value = '';
        inputLeft.focus();
    });

    swapBtn.addEventListener("click", function () {
        const temp = fromUnit;
        fromUnit = toUnit;
        toUnit = temp;

        calculate();
    });

    calculate();

    // Menus desplegables "U"

    function createUnitMenu(textColor, alignClass, onSelect) {

        // Contenedor
        const container = document.createElement("div");
        container.className = "relative mt-4";

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "U";
        button.className = `w-12 h-12 rounded-xl bg-neutral-200 border border-neutral-300 font-bold text-xl cursor-pointer transition hover:bg-neutral-300 ${textColor}`;
        button.title = "Seleccionar unidad";

        // Lista desplegable
        const list = document.createElement("ul");
        list.className = `hidden absolute z-10 mt-2 w-56 max-h-64 overflow-auto bg-white border border-neutral-300 rounded-xl shadow-lg p-1 ${alignClass}`;

        // Llenar lista de unidades
        for (const unit of config.units) {
            const li = document.createElement("li");
            const optionBtn = document.createElement("button");
            optionBtn.type = 'button';
            optionBtn.textContent = unit.label;
            optionBtn.className = 'w-full text-left px-3 py-2 rounded-lg cursor-pointer hover:bg-neutral-100';

            optionBtn.addEventListener("click", function () {
                list.classList.add('hidden');
                onSelect(unit);
            });

            li.appendChild(optionBtn);
            list.appendChild(li);

        }

        // Abrir y cerrar al pulsar "U"
        button.addEventListener('click', function (e) {
            e.stopPropagation();
            root.querySelectorAll('ul').forEach(function (ul) {
                if (ul !== list) ul.classList.add('hidden');
            });
            list.classList.toggle('hidden');
        });

        container.appendChild(button);
        container.appendChild(list);

        return { container, list };

    }
    // Cerrar al pulsar en cualquier sitio
    document.addEventListener('click', function () {
        leftMenu.list.classList.add('hidden');
        rightMenu.list.classList.add('hidden');
    });
}

