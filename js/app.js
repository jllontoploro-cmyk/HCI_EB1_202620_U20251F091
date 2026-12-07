/**
 * CONECTA EMPLEO — LÓGICA INTERACTIVA Y SIMULACIONES DE IA
 * Sin dependencias externas | Vanilla JS ES6+
 */

document.addEventListener('DOMContentLoaded', () => {
  // Utilidad global para mostrar mensajes de retroalimentación accesible
  const mostrarFeedback = (mensaje) => {
    const banner = document.getElementById('live-feedback');
    if (!banner) return;
    banner.textContent = mensaje;
    banner.hidden = false;
    banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  /* ========================================================================
     PANTALLA 1: MI RUTA Y MIS GUARDADOS
     ======================================================================== */
  const btnToggleFiltros = document.getElementById('btn-toggle-filtros');
  const panelFiltrosP1 = document.getElementById('panel-filtros-p1');
  if (btnToggleFiltros && panelFiltrosP1) {
    btnToggleFiltros.addEventListener('click', () => {
      const expandido = btnToggleFiltros.getAttribute('aria-expanded') === 'true';
      btnToggleFiltros.setAttribute('aria-expanded', String(!expandido));
      panelFiltrosP1.hidden = expandido;
    });
  }

  // Filtrado de tarjetas guardadas
  const formBusquedaP1 = document.getElementById('form-busqueda-p1');
  if (formBusquedaP1) {
    formBusquedaP1.addEventListener('submit', (e) => {
      e.preventDefault();
      const termino = document.getElementById('input-busqueda').value.toLowerCase().trim();
      const tarjetas = document.querySelectorAll('#lista-guardados .job-card');
      let visibles = 0;

      tarjetas.forEach((card) => {
        const coincide = card.textContent.toLowerCase().includes(termino);
        card.hidden = !coincide;
        if (coincide) visibles++;
      });

      mostrarFeedback(`Búsqueda aplicada: se muestran ${visibles} oportunidades guardadas.`);
    });
  }

  // Simulación de IA Pantalla 1: Explicación, Aceptar, Editar y Descartar
  const btnExplicarIa = document.getElementById('btn-explicar-ia');
  const explicacionIaP1 = document.getElementById('explicacion-ia-p1');
  if (btnExplicarIa && explicacionIaP1) {
    btnExplicarIa.addEventListener('click', () => {
      const abierto = btnExplicarIa.getAttribute('aria-expanded') === 'true';
      btnExplicarIa.setAttribute('aria-expanded', String(!abierto));
      explicacionIaP1.hidden = abierto;
    });
  }

  const btnAceptarIa = document.getElementById('btn-aceptar-ia');
  const btnEditarIa = document.getElementById('btn-editar-ia');
  const btnDescartarIa = document.getElementById('btn-descartar-ia');
  const editorIa = document.getElementById('editor-sugerencia-ia');
  const btnGuardarEdicionIa = document.getElementById('btn-guardar-edicion-ia');
  const barraRuta = document.getElementById('barra-ruta');
  const porcentajeRuta = document.getElementById('porcentaje-ruta');
  const bloqueIaP1 = document.getElementById('bloque-ia-p1');

  if (btnAceptarIa && barraRuta && porcentajeRuta) {
    btnAceptarIa.addEventListener('click', () => {
      barraRuta.style.width = '85%';
      porcentajeRuta.textContent = '85 %';
      barraRuta.parentElement.setAttribute('aria-valuenow', '85');
      mostrarFeedback('Sugerencia de IA añadida a tu ruta. Compatibilidad actualizada al 85 %.');
    });
  }

  if (btnEditarIa && editorIa) {
    btnEditarIa.addEventListener('click', () => {
      editorIa.hidden = !editorIa.hidden;
    });
  }

  if (btnGuardarEdicionIa) {
    btnGuardarEdicionIa.addEventListener('click', () => {
      const seleccion = document.getElementById('select-alternativa-ia').value;
      document.getElementById('titulo-ia-p1').textContent = `Sugerencia de IA: ${seleccion}`;
      editorIa.hidden = true;
      mostrarFeedback(`Ruta personalizada con: "${seleccion}".`);
    });
  }

  if (btnDescartarIa && bloqueIaP1) {
    btnDescartarIa.addEventListener('click', () => {
      bloqueIaP1.hidden = true;
      mostrarFeedback('Sugerencia descartada. Puedes ajustar tu ruta manualmente cuando desees.');
    });
  }

  // Botones de recordatorio en guardados
  document.querySelectorAll('.btn-recordatorio').forEach((btn) => {
    btn.addEventListener('click', () => {
      const activo = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', String(!activo));
      const oferta = btn.dataset.oferta;
      if (!activo) {
        btn.textContent = '✓ Recordatorio activo';
        mostrarFeedback(`Recordatorio programado 48 horas antes del cierre para: ${oferta}.`);
      } else {
        btn.innerHTML = '&#128276; Recordatorio';
        mostrarFeedback(`Recordatorio cancelado para: ${oferta}.`);
      }
    });
  });

  // Minicalendario interactivo
  const detalleCalendario = document.getElementById('detalle-fecha-calendario');
  document.querySelectorAll('.cal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (detalleCalendario) {
        detalleCalendario.innerHTML = `<strong>Fecha seleccionada:</strong> ${btn.dataset.evento}`;
      }
    });
  });

  /* ========================================================================
     PANTALLA 2: COMPARADOR DE OPORTUNIDADES
     ======================================================================== */
  // Filtros recientes seleccionables (chips)
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const activo = chip.classList.toggle('active');
      chip.setAttribute('aria-pressed', String(activo));
      mostrarFeedback(`Filtro "${chip.textContent.trim()}" ${activo ? 'activado' : 'desactivado'}.`);
    });
  });

  // Botones Postular y Guardar comparación
  const btnPostularElegida = document.getElementById('btn-postular-elegida');
  if (btnPostularElegida) {
    btnPostularElegida.addEventListener('click', () => {
      const elegida = document.querySelector('input[name="oferta-elegida"]:checked');
      const nombre = elegida ? elegida.value : 'la oferta seleccionada';
      mostrarFeedback(`Iniciando postulación rápida con perfil verificado para: ${nombre}.`);
    });
  }

  const btnGuardarComparacion = document.getElementById('btn-guardar-comparacion');
  if (btnGuardarComparacion) {
    btnGuardarComparacion.addEventListener('click', () => {
      mostrarFeedback('Tabla comparativa guardada en tu historial de decisiones.');
    });
  }

  // Simulación de IA Pantalla 2: Recálculo en tiempo real con sliders
  const sliderSueldo = document.getElementById('slider-sueldo');
  const sliderModalidad = document.getElementById('slider-modalidad');
  const sliderCrecimiento = document.getElementById('slider-crecimiento');
  const listaSectoresIa = document.getElementById('lista-sectores-ia');
  const togglePreferencias = document.getElementById('toggle-preferencias');
  const contenedorSliders = document.getElementById('contenedor-sliders');

  const recalcularSectoresIA = () => {
    if (!sliderSueldo || !listaSectoresIa) return;

    const wSueldo = Number(sliderSueldo.value);
    const wMod = Number(sliderModalidad.value);
    const wCrec = Number(sliderCrecimiento.value);

    document.getElementById('val-sueldo').textContent = `${wSueldo} %`;
    document.getElementById('val-modalidad').textContent = `${wMod} %`;
    document.getElementById('val-crecimiento').textContent = `${wCrec} %`;

    const totalPeso = (wSueldo + wMod + wCrec) || 1;

    // Base de atributos por sector (escala 0-100)
    const sectores = [
      { nombre: 'Fintech y Banca Digital', sueldo: 95, modalidad: 75, crecimiento: 92 },
      { nombre: 'Tecnología y Software B2B', sueldo: 86, modalidad: 96, crecimiento: 88 },
      { nombre: 'Salud Digital (HealthTech)', sueldo: 78, modalidad: 90, crecimiento: 80 }
    ];

    const calculados = sectores.map((s) => {
      const puntaje = Math.round(
        (s.sueldo * wSueldo + s.modalidad * wMod + s.crecimiento * wCrec) / totalPeso
      );
      return { nombre: s.nombre, puntaje };
    }).sort((a, b) => b.puntaje - a.puntaje);

    listaSectoresIa.innerHTML = calculados
      .map(
        (item) => `
        <li class="sector-item">
          <span>${item.nombre}</span>
          <span class="sector-score">${item.puntaje} %</span>
        </li>`
      )
      .join('');
  };

  if (sliderSueldo && sliderModalidad && sliderCrecimiento) {
    recalcularSectoresIA();
    [sliderSueldo, sliderModalidad, sliderCrecimiento].forEach((slider) => {
      slider.addEventListener('input', recalcularSectoresIA);
    });
  }

  if (togglePreferencias && contenedorSliders) {
    togglePreferencias.addEventListener('change', () => {
      contenedorSliders.classList.toggle('disabled', !togglePreferencias.checked);
      mostrarFeedback(
        togglePreferencias.checked
          ? 'Preferencias personalizadas activadas para el cálculo de IA.'
          : 'Preferencias pausadas: usando ponderación estándar.'
      );
    });
  }

  const btnVerPorqueP2 = document.getElementById('btn-ver-porque-p2');
  const explicacionIaP2 = document.getElementById('explicacion-ia-p2');
  if (btnVerPorqueP2 && explicacionIaP2) {
    btnVerPorqueP2.addEventListener('click', () => {
      const abierto = btnVerPorqueP2.getAttribute('aria-expanded') === 'true';
      btnVerPorqueP2.setAttribute('aria-expanded', String(!abierto));
      explicacionIaP2.hidden = abierto;
    });
  }

  /* ========================================================================
     PANTALLA 3: POSTULACIÓN GUIADA Y ACCESIBILIDAD
     ======================================================================== */
  // Controles de tamaño de fuente (A+ / A-)
  let tamanoBase = 16;
  const btnTextoMas = document.getElementById('btn-texto-mas');
  const btnTextoMenos = document.getElementById('btn-texto-menos');
  if (btnTextoMas && btnTextoMenos) {
    btnTextoMas.addEventListener('click', () => {
      if (tamanoBase < 22) {
        tamanoBase += 2;
        document.documentElement.style.setProperty('--font-size-base', `${tamanoBase}px`);
        mostrarFeedback(`Tamaño de letra aumentado (${tamanoBase}px).`);
      }
    });

    btnTextoMenos.addEventListener('click', () => {
      if (tamanoBase > 14) {
        tamanoBase -= 2;
        document.documentElement.style.setProperty('--font-size-base', `${tamanoBase}px`);
        mostrarFeedback(`Tamaño de letra reducido (${tamanoBase}px).`);
      }
    });
  }

  // Modo alto contraste
  const btnAltoContraste = document.getElementById('btn-alto-contraste');
  if (btnAltoContraste) {
    btnAltoContraste.addEventListener('click', () => {
      const activo = document.body.classList.toggle('high-contrast');
      btnAltoContraste.setAttribute('aria-pressed', String(activo));
      mostrarFeedback(activo ? 'Modo de alto contraste activado.' : 'Modo de alto contraste desactivado.');
    });
  }

  // Glosario "¿Qué significa?"
  const btnGlosario = document.getElementById('btn-glosario');
  const panelGlosario = document.getElementById('panel-glosario');
  const btnCerrarGlosario = document.getElementById('btn-cerrar-glosario');
  if (btnGlosario && panelGlosario) {
    btnGlosario.addEventListener('click', () => {
      const abierto = btnGlosario.getAttribute('aria-expanded') === 'true';
      btnGlosario.setAttribute('aria-expanded', String(!abierto));
      panelGlosario.hidden = abierto;
    });
  }
  if (btnCerrarGlosario && panelGlosario && btnGlosario) {
    btnCerrarGlosario.addEventListener('click', () => {
      panelGlosario.hidden = true;
      btnGlosario.setAttribute('aria-expanded', 'false');
    });
  }

  // Enlace Privacidad
  const btnPrivacidad = document.getElementById('btn-privacidad');
  const detallePrivacidad = document.getElementById('detalle-privacidad');
  if (btnPrivacidad && detallePrivacidad) {
    btnPrivacidad.addEventListener('click', () => {
      const abierto = btnPrivacidad.getAttribute('aria-expanded') === 'true';
      btnPrivacidad.setAttribute('aria-expanded', String(!abierto));
      detallePrivacidad.hidden = abierto;
    });
  }

  // Simulación de IA Pantalla 3: Asistente de voz con confirmación obligatoria
  const btnMicrofono = document.getElementById('btn-microfono');
  const textoBtnMic = document.getElementById('texto-btn-mic');
  const textoEntendido = document.getElementById('texto-entendido');
  const accionesVoz = document.getElementById('acciones-voz');
  const btnConfirmarVoz = document.getElementById('btn-confirmar-voz');
  const btnRepetirVoz = document.getElementById('btn-repetir-voz');

  const simularDictado = () => {
    if (!btnMicrofono || !textoEntendido) return;
    btnMicrofono.classList.add('listening');
    btnMicrofono.setAttribute('aria-pressed', 'true');
    textoBtnMic.textContent = 'Escuchando... (simulación)';
    textoEntendido.value = 'Procesando voz...';

    setTimeout(() => {
      btnMicrofono.classList.remove('listening');
      btnMicrofono.setAttribute('aria-pressed', 'false');
      textoBtnMic.textContent = 'Hablar por micrófono';
      textoEntendido.value =
        '«Trabajé diez años ordenando mercadería y controlando guías en almacén. Tengo disponibilidad inmediata.»';
      if (accionesVoz) accionesVoz.hidden = false;
      mostrarFeedback('Texto dictado listo. Por favor confirma si es correcto presionando "Sí, eso dije".');
    }, 900);
  };

  if (btnMicrofono) {
    btnMicrofono.addEventListener('click', simularDictado);
  }

  if (btnConfirmarVoz) {
    btnConfirmarVoz.addEventListener('click', () => {
      const valorDato2 = document.getElementById('valor-dato-2');
      if (valorDato2) {
        valorDato2.textContent = 'Operario de almacén (10 años) — Disponibilidad inmediata';
      }
      accionesVoz.hidden = true;
      mostrarFeedback('Dictado confirmado y guardado en tu experiencia.');
    });
  }

  if (btnRepetirVoz) {
    btnRepetirVoz.addEventListener('click', simularDictado);
  }

  // Botón "Escuchar esta pantalla" (Síntesis de voz nativa del navegador)
  const btnEscucharPantalla = document.getElementById('btn-escuchar-pantalla');
  if (btnEscucharPantalla) {
    btnEscucharPantalla.addEventListener('click', () => {
      const mensajeLectura =
        'Estás en el Paso 2 de 4 de tu postulación. Revisa tu nombre, teléfono y experiencia. Si todo está bien, presiona Es correcto y luego el botón Enviar postulación.';
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const locucion = new SpeechSynthesisUtterance(mensajeLectura);
        locucion.lang = 'es-ES';
        window.speechSynthesis.speak(locucion);
      }
      mostrarFeedback(`Lectura en voz alta: "${mensajeLectura}"`);
    });
  }

  // Confirmación de datos y prevención de errores en botón Enviar postulación
  const datosConfirmados = { 1: false, 2: false };
  const btnEnviarPostulacion = document.getElementById('btn-enviar-postulacion');
  const avisoHabilitar = document.getElementById('aviso-habilitar');

  const verificarHabilitacionEnvio = () => {
    if (!btnEnviarPostulacion) return;
    const ambosListos = datosConfirmados[1] && datosConfirmados[2];
    btnEnviarPostulacion.disabled = !ambosListos;
    if (ambosListos && avisoHabilitar) {
      avisoHabilitar.textContent = '✓ Todos tus datos están confirmados. Ya puedes enviar tu postulación.';
    }
  };

  document.querySelectorAll('.btn-confirmar-dato').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.target;
      datosConfirmados[id] = true;
      const item = document.getElementById(`item-dato-${id}`);
      if (item) item.classList.add('confirmed');
      btn.textContent = '✓ Confirmado';
      verificarHabilitacionEnvio();
      mostrarFeedback(`Dato ${id} confirmado correctamente.`);
    });
  });

  document.querySelectorAll('.btn-cambiar-dato').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.target;
      const campo = document.getElementById(`valor-dato-${id}`);
      if (!campo) return;
      const nuevoValor = window.prompt('Escribe el dato corregido:', campo.textContent);
      if (nuevoValor && nuevoValor.trim() !== '') {
        campo.textContent = nuevoValor.trim();
        datosConfirmados[id] = false;
        const item = document.getElementById(`item-dato-${id}`);
        if (item) item.classList.remove('confirmed');
        verificarHabilitacionEnvio();
        mostrarFeedback(`Dato ${id} actualizado. Presiona "Es correcto" para confirmarlo.`);
      }
    });
  });

  if (btnEnviarPostulacion) {
    btnEnviarPostulacion.addEventListener('click', () => {
      btnEnviarPostulacion.disabled = true;
      btnEnviarPostulacion.textContent = '✓ Postulación enviada con éxito';
      const pasoRevision = document.getElementById('paso-revision');
      if (pasoRevision) pasoRevision.classList.add('active');
      mostrarFeedback(
        '¡Postulación enviada! Código de comprobante #CE-2026-894. Tu solicitud pasó a "En revisión".'
      );
    });
  }
});