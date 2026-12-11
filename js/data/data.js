const CONVERTERS = {
    length: {
        units: [
            { id: 'm', label: 'Metros (m)', factor: 1 },
            { id: 'km', label: 'Kilómetros (km)', factor: 1000 },
            { id: 'hm', label: 'Hectómetros (hm)', factor: 100 },
            { id: 'dam', label: 'Decámetros (dam)', factor: 10 },
            { id: 'dm', label: 'Decímetros (dm)', factor: 0.1 },
            { id: 'cm', label: 'Centímetros (cm)', factor: 0.01 },
            { id: 'mm', label: 'Milímetros (mm)', factor: 0.001 },
            { id: 'mi', label: 'Millas (mi)', factor: 1609.344 },
            { id: 'yd', label: 'Yardas (yd)', factor: 0.9144 },
            { id: 'ft', label: 'Pies (ft)', factor: 0.3048 },
            { id: 'in', label: 'Pulgadas (in)', factor: 0.0254 },
        ]
    },
    mass: {
        units: [
            { id: 'g', label: 'Gramos (g)', factor: 1 },
            { id: 't', label: 'Toneladas (t)', factor: 1000000 },
            { id: 'kg', label: 'Kilogramos (kg)', factor: 1000 },
            { id: 'hg', label: 'Hectógramos (hg)', factor: 100 },
            { id: 'dag', label: 'Decágramos (dag)', factor: 10 },
            { id: 'dg', label: 'Decígramos (dg)', factor: 0.1 },
            { id: 'cg', label: 'Centígramos (cg)', factor: 0.01 },
            { id: 'mg', label: 'Milígramos (mg)', factor: 0.001 },
            { id: 'lb', label: 'Libras (lb)', factor: 453.59 },
            { id: 'oz', label: 'Onzas (oz)', factor: 28.35 },
        ]
    },
};