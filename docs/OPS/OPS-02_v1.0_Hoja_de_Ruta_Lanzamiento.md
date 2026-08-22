# OPS-02 — Hoja de ruta de lanzamiento: catálogo real y cobro en vivo

**Teralya · Versión 1.0 · 22/08/2026 · Estado: PROPUESTA PARA EL CTO · Preparado por Claude a petición del CEO**

## Objetivo

Separar el lanzamiento en dos hitos independientes para no bloquear la carga de catálogo real por bodegas fundadoras a la espera de que el cobro en vivo esté disponible, y dar al CTO una lista accionable, con responsable y bloqueo real, para llegar a la fecha objetivo de octubre de 2026 (Decisión 0009).

Este documento no cambia alcance, código, rutas ni decisiones ya aprobadas. Es un plan de secuenciación sobre gates ya existentes en `docs/INDEX.md`, OPS-01 y OPS-01 (Pagos Stripe Connect).

## Punto de partida verificado

- El flujo completo de alta de Bodega (solicitud profesional → aprobación administrativa → activación → login → alta de vino) está implementado y verificado extremo a extremo, tanto en staging (`OPS-01_Evidencias_Staging_2026-07-20.md`) como en una verificación técnica independiente ejecutada contra Postgres/Redis nativos con el backend compilado.
- Stripe Connect con reparto 85/15 multi-bodega está implementado en código y probado en modo test (Decisión 0030), pero su activación en vivo permanece condicionada.
- Producción permanece bloqueada en su conjunto hasta cerrar OPS-01 (Decisión 0029; `docs/INDEX.md`, sección "Estado operativo real").
- Hallazgo abierto de auditoría técnica previa, no resuelto todavía: `compose.staging.yaml` no incluye reverse proxy/TLS explícito, y ningún workflow de GitHub Actions actual (`staging.yml`, `infrastructure.yml`) ejecuta un paso de despliegue real — ambos solo compilan y validan. Esto debe cerrarse antes de HITO B.

## HITO A — Catálogo real de bodegas fundadoras (sin cobro en vivo)

No depende de que el cobro esté resuelto. Puede arrancar de inmediato.

| Acción | Responsable | Bloqueo | Estado |
|---|---|---|---|
| Publicar el entorno en dominio real accesible a bodegas invitadas, con checkout desactivado o limitado a modo test | CTO | Ninguno técnico identificado; reutiliza lo ya validado en staging | Pendiente de iniciar |
| Seleccionar y contactar a las primeras bodegas fundadoras a invitar | CEO | Ninguno | Pendiente de iniciar |
| Umbral de catálogo antes de abrir al público: referencia de viabilidad ~20 bodegas activas / ~150-200 vinos | CEO/CTO | Depende del ritmo de alta de bodegas | Referencia, no bloqueo duro |

## HITO B — Cobro en vivo / producción completa

### B1 — Técnico (bajo control directo del CTO)

| Acción | Bloqueo | Prioridad |
|---|---|---|
| Cerrar el resto de gates de salida de OPS-01: CI de Backend/Frontend/OpenAPI/Infraestructura en verde, cero vulnerabilidades altas o críticas, HTTPS válido con origen no accesible fuera de Cloudflare salvo SSH restringido, Postgres/Redis sin puertos públicos | Ninguno externo | P0 |
| Definir e implementar un paso de despliegue real a Hetzner en los workflows existentes (hoy `staging.yml`/`infrastructure.yml` solo compilan y validan) | Ninguno externo | P0 |
| Añadir reverse proxy/TLS explícito al compose de staging | Ninguno externo | P0 |
| Ensayar restauración de backup y dejar evidencia | Ninguno externo | P1 |
| Separar secretos live de Stripe de los de test | Depende de que Stripe apruebe la cuenta de producción de Teralya | P1 |

### B2 — Decisión del CEO, sin dependencia externa

| Acción | Prioridad |
|---|---|
| Política operativa ante cobro confirmado sin stock disponible (gate de salida de OPS-01 pendiente de tu decisión explícita) | P0 |
| Aprobación formal de límites y ventanas de autenticación (Seguridad) | P1 |

### B3 — Externo, fuera del control directo de Teralya (mayor riesgo de calendario)

| Acción | Por qué es lento |
|---|---|
| Revisión legal/fiscal externa antes de operar multi-país a escala | Depende de asesoría externa; iniciar cuanto antes |
| Datos fiscales completos de Teralya | Depende de gestoría/asesoría |
| Dictamen fiscal sobre IVA de la comisión y facturación transfronteriza | Depende de asesoría externa |
| NIF-IVA y domicilio fiscal verificado de cada Bodega | Depende de que cada bodega responda |
| Cuenta Stripe Connect de producción completada por cada Bodega | Depende de que cada bodega complete el onboarding; Stripe puede pedir documentación adicional |

## Secuenciación recomendada

1. **Ya:** arrancar HITO A (dominio real + primeras bodegas) en paralelo con encargar la revisión legal/fiscal externa (B3), por ser lo de mayor plazo y menor control directo.
2. **En paralelo:** CTO cierra B1 (pipeline de despliegue real a Hetzner, TLS, resto de gates de OPS-01).
3. **CEO cierra B2** (política de cobro sin stock, aprobación de Seguridad) en cuanto B1 esté avanzado, para no bloquear el cierre de OPS-01 por una decisión pendiente.
4. **Según las bodegas van completando catálogo en HITO A**, se les pide en paralelo NIF-IVA verificado y onboarding Stripe Connect de producción (B3), en vez de esperar a tener todas las bodegas fundadoras antes de empezar ese trámite.

## Siguiente paso obligatorio

CTO: confirmar o corregir el estado real de B1 (pipeline de despliegue a Hetzner y TLS en staging), ya que es el bloqueo técnico más directo bajo su control y el que más condiciona si octubre de 2026 sigue siendo una fecha realista.
