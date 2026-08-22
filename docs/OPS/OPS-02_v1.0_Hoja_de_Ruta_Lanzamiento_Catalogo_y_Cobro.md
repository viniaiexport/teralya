# OPS-02 — Hoja de ruta de lanzamiento: catálogo real y cobro en vivo

**Teralya · Versión 1.1 · 22/08/2026 · Estado: APROBADO POR CEO Y CTO · EN EJECUCIÓN**

## Objetivo

Separar el lanzamiento en dos tracks independientes para no bloquear la carga de catálogo real por Bodegas fundadoras a la espera de que el cobro en vivo esté disponible, y mantener una secuencia accionable hasta la fecha objetivo de octubre de 2026.

Este documento no cambia alcance, arquitectura, código, rutas ni decisiones ya aprobadas. Solo ordena trabajo ya previsto en `docs/INDEX.md`, OPS-01 y el gate de pagos Stripe Connect.

## Punto de partida oficial

- El flujo de alta de Bodega, aprobación administrativa, activación, inicio de sesión y alta de vino está implementado y validado en staging.
- Stripe Connect con cobro único y reparto multi-bodega está implementado en código y probado en modo test, pero la activación live permanece condicionada.
- Producción permanece bloqueada hasta cerrar OPS-01.
- La infraestructura de staging ya dispone de Caddy como reverse proxy/TLS, despliegue mediante reconciliador en Hetzner y verificación automática desde GitHub Actions. Estos elementos se consideran cerrados técnicamente y solo requieren regresión, no reimplementación.

## TRACK A — Catálogo real de Bodegas fundadoras

Puede arrancar de inmediato y no depende del cobro en vivo.

| Acción | Responsable | Bloqueo | Estado |
|---|---|---|---|
| Habilitar acceso controlado a Bodegas invitadas para alta, perfil y carga de vinos, sin activar cobros live | CTO | No requiere Stripe live | ▶ EN EJECUCIÓN |
| Seleccionar y contactar primeras Bodegas fundadoras | CEO | Ninguno técnico | ▶ EN PREPARACIÓN |
| Dar soporte al onboarding de perfil, imágenes, fichas y catálogo | CTO / operación | Ritmo de respuesta de cada Bodega | Pendiente por Bodega |
| Referencia de densidad inicial: ~20 Bodegas activas / ~150-200 vinos | CEO/CTO | Es referencia analítica, no gate duro | Referencia |

### Gate de Track A

Track A se considera suficientemente maduro para apertura pública cuando el CEO y CTO acuerden que existe una densidad de catálogo razonable y las Bodegas participantes tengan perfiles y vinos completos y verificables. No existe un umbral normativo obligatorio.

## TRACK B — Cobro en vivo / producción completa

### B1 — Técnico bajo control del CTO

| Acción | Estado real | Prioridad |
|---|---|---|
| CI Backend/Frontend/OpenAPI/Infraestructura | Cerrado técnicamente; mantener regresión | P1 |
| Reverse proxy/TLS con Caddy | ✅ Implementado | Cerrado |
| Despliegue/reconciliación automática en Hetzner | ✅ Implementado y evidenciado | Cerrado |
| HTTPS y aislamiento del origen vía Cloudflare | ✅ Evidenciado | Cerrado |
| PostgreSQL/Redis sin exposición pública | ✅ Evidenciado | Cerrado |
| Backup y restauración | ✅ Ensayado y evidenciado | Cerrado |
| Recorrido Stripe Connect multi-bodega E2E en staging | Pendiente real | P0 |
| Separar secretos Stripe live/test | Pendiente para live | P0 |
| Repetición de webhook sin duplicidades | Pendiente de evidencia final del recorrido | P0 |
| Reembolso con reversión previa de transferencias y restitución única de stock | Pendiente de evidencia final | P0 |

### Avance técnico verificado el 22/08/2026

| Gate | Evidencia real | Estado |
|---|---|---|
| Recorrido multi-bodega con persistencia real | CI sobre PostgreSQL 16 y Redis 7: 45 archivos y 221 pruebas; cubre dos SubPedidos, dos transferencias, comisión, cinco documentos económicos, aislamiento por Bodega, dos reversiones, un reembolso y restitución única de stock | ✅ CERRADO EN ENTORNO CONTROLADO |
| Webhook idempotente | Repetición concurrente y replay con distinto `event_id` no duplican líneas, SubPedidos, documentos, transferencias ni descuento de stock | ✅ CERRADO EN ENTORNO CONTROLADO |
| Reversión y reembolso | La prueba E2E verifica reversión de ambas transferencias antes del reembolso, `total_repartido=0`, anulación de cinco documentos y segundo intento sin nueva reversión, reembolso ni reposición | ✅ CERRADO EN ENTORNO CONTROLADO |
| Documentos económicos | Justificante de Comprador, dos liquidaciones y dos documentos de comisión; cada Bodega recibe solo los documentos de su SubPedido | ✅ CERRADO EN ENTORNO CONTROLADO |
| Separación test/live | `STRIPE_MODE` explícito, validación de coherencia con `sk_test_`/`sk_live_` y rechazo de webhooks cuyo `livemode` no coincide | 🟡 IMPLEMENTADO EN PR #108; PENDIENTE DE MERGE Y DESPLIEGUE |
| Stripe test real en staging | `https://staging.teralya.eu/health/ready` responde `ready`, pero el catálogo contiene 0 vinos y no hay dos Bodegas Connect test preparadas en la sesión de verificación | 🔴 PENDIENTE REAL |

La evidencia detallada está en `docs/OPS/OPS-02_Evidencias_Track_B_2026-08-22.md`. Ningún resultado con gateway Stripe controlado se presenta como sustituto de la prueba final contra la API test de Stripe.

### B2 — Decisiones internas

| Acción | Responsable | Prioridad |
|---|---|---|
| Política operativa ante cobro confirmado sin stock disponible | CEO | P0 |
| Aprobación formal de límites y ventanas de autenticación | Seguridad / CEO-CTO | P1 |

### B3 — Externo y de mayor riesgo de calendario

| Acción | Dependencia |
|---|---|
| Revisión legal/fiscal externa antes de operación multi-país a escala | Asesoría externa |
| Datos fiscales completos y verificados de Teralya | Gestoría / asesoría |
| Dictamen sobre IVA de la comisión y facturación transfronteriza | Asesoría fiscal |
| NIF-IVA y domicilio fiscal verificado de cada Bodega | Respuesta de cada Bodega |
| Onboarding Stripe Connect de producción de cada Bodega | Bodega + Stripe |

## Secuenciación aprobada

1. Arrancar Track A inmediatamente con Bodegas invitadas, sin esperar a Stripe live.
2. En paralelo, CTO cierra el recorrido Stripe Connect multi-bodega E2E y la separación test/live.
3. Iniciar cuanto antes revisión legal/fiscal externa y recopilación de datos fiscales, por ser el riesgo real de calendario.
4. Solicitar a cada Bodega NIF-IVA, domicilio fiscal y onboarding Connect live en paralelo con su carga de catálogo.
5. CEO cierra la política de cobro confirmado sin stock antes del cierre de OPS-01.
6. Producción solo se activa cuando OPS-01 quede completamente cerrado.

## Riesgo de lanzamiento

El principal riesgo de octubre de 2026 no es el reverse proxy, TLS ni el mecanismo de despliegue, que ya están implementados y evidenciados. El riesgo está en la combinación de:

- evidencia final del flujo multi-bodega de Stripe Connect;
- onboarding live y datos fiscales de las Bodegas;
- revisión legal/fiscal externa;
- decisiones operativas y de Seguridad pendientes.

## Siguiente paso obligatorio

- **CTO:** ejecutar y documentar el recorrido Stripe Connect multi-bodega E2E en staging.
- **CEO:** avanzar propuesta e invitación a Bodegas fundadoras y preparar la decisión sobre cobro confirmado sin stock.
- **En paralelo:** iniciar la revisión legal/fiscal externa y la recopilación de datos fiscales necesarios para live.
