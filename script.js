document.getElementById('btnCalcular').addEventListener('click', function() {
    const cliente = document.getElementById('cliente').value.trim();
    const presupuesto = parseFloat(document.getElementById('presupuesto').value);
    const errorDiv = document.getElementById('errorMessages');
    const resultsArea = document.getElementById('resultsArea');
    
    errorDiv.innerHTML = '';
    errorDiv.style.display = 'none';
    resultsArea.innerHTML = '';

    let errores = [];
    
    if (cliente === "") errores.push("El nombre del cliente es obligatorio.");
    if (isNaN(presupuesto) || presupuesto <= 0) errores.push("El presupuesto total debe ser mayor a 0.");

    const nombres = document.querySelectorAll('.canal-nombre');
    const porcentajes = document.querySelectorAll('.canal-porcentaje');
    const cpcs = document.querySelectorAll('.canal-cpc');
    
    let sumaPorcentajes = 0;
    let datosCanales = [];

    for (let i = 0; i < 5; i++) {
        let n = nombres[i].value;
        let p = parseFloat(porcentajes[i].value);
        let c = parseFloat(cpcs[i].value);

        if (isNaN(p) || p < 0 || p > 100) {
            errores.push(`El % del canal ${n} debe estar entre 0 y 100.`);
        }
        if (isNaN(c) || c <= 0) {
            errores.push(`El CPC del canal ${n} debe ser mayor que 0.`);
        }

        sumaPorcentajes += (isNaN(p) ? 0 : p);
        datosCanales.push({ nombre: n, porcentaje: p, cpc: c });
    }

    if (sumaPorcentajes !== 100) {
        errores.push(`Los porcentajes deben sumar 100% (actual: ${sumaPorcentajes}%).`);
    }

    if (errores.length > 0) {
        errorDiv.style.display = 'block';
        errores.forEach(err => {
            const p = document.createElement('p');
            p.textContent = `• ${err}`;
            errorDiv.appendChild(p);
        });
        return; 
    }

    let clicsTotales = 0;
    let resultados = datosCanales.map(canal => {
        let monto = presupuesto * (canal.porcentaje / 100);
        let clics = monto / canal.cpc;
        clicsTotales += clics;
        return { ...canal, monto, clics };
    });

    resultsArea.innerHTML = `<h3>Resultados para ${cliente}</h3>`;
    let maxClics = Math.max(...resultados.map(r => r.clics));

    resultados.forEach(res => {
        let porcentajeDeClics = (res.clics / clicsTotales) * 100;
        let categoria = "";

        if (porcentajeDeClics > 50) categoria = "Canal Estrella";
        else if (porcentajeDeClics >= 20) categoria = "Canal Principal";
        else if (porcentajeDeClics >= 10) categoria = "Canal Secundario";
        else categoria = "Canal Marginal";

        const div = document.createElement('div');
        div.className = `result-item ${res.clics === maxClics ? 'highlight' : ''}`;

        let montoFormateado = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(res.monto);
        
        div.innerHTML = `
            <span>${res.nombre}<br><small>${categoria}</small></span>
            <span>${montoFormateado}</span>
            <span>${Math.round(res.clics)} clics</span>
        `;
        resultsArea.appendChild(div);
    });

    const totalDiv = document.createElement('div');
    totalDiv.style.marginTop = "15px";
    totalDiv.innerHTML = `<strong>Total de clics estimados: ${Math.round(clicsTotales)}</strong>`;
    resultsArea.appendChild(totalDiv);
});