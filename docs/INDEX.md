# Índice Maestro de Documentación — Teralya

**Versión 7.7 · 22 de agosto de 2026 · Puerta de entrada a la documentación oficial**

Este índice identifica las fuentes normativas vigentes, los documentos actualmente en desarrollo y los bloqueos reales. Ningún documento histórico sustituye una versión posterior identificada aquí.

## CAP — Documentación funcional

| Código | Nombre | Versión | Estado | Ubicación |
|---|---|---|---|---|
| CAP-01 | Entidades del Sistema | 1.0 | ✅ APROBADO | docs/CAP/CAP-01-Entidades-del-Sistema.pdf |
| CAP-02 | Modelo de Datos | 1.3 | ✅ APROBADO POR CTO | docs/CAP/CAP-02_v1.3_Modelo_de_Datos_APROBADO.md |
| CAP-03 | Producto del MVP | 1.0 | ✅ APROBADO | docs/CAP/CAP-03-Producto-del-MVP.md |
| CAP-04 | Flujos Funcionales | 1.0 | ✅ APROBADO | docs/CAP/CAP-04-Flujos-Funcionales.md |
| CAP-05 | Pantallas del MVP | 1.0 | ✅ APROBADO | docs/CAP/CAP-05-Pantallas-del-MVP.pdf |
| CAP-06 | Casos de Uso | 1.0 | ✅ APROBADO | docs/CAP/CAP-06-Casos-de-Uso.pdf |
| CAP-07 | Historias de Usuario | 1.3 | ✅ APROBADO POR CTO | docs/CAP/CAP-07_v1.3_Historias_de_Usuario_APROBADO.md |
| CAP-08 | Criterios de Aceptación | 1.4 | ✅ APROBADO POR CTO | docs/CAP/CAP-08_v1.4_Criterios_de_Aceptacion_APROBADO.md |
| CAP-09 | Cierre funcional de la web del MVP | 1.0 | ✅ APROBADO POR CTO CON AUTORIZACIÓN CEO | docs/CAP/CAP-09_v1.0_Cierre_Funcional_Web_APROBADO.md |

## INF — Documentación técnica

| Código | Nombre | Versión | Estado | Ubicación |
|---|---|---|---|---|
| INF-05 | Esquema de Base de Datos | 1.5 | ✅ APROBADO POR CTO | docs/INF/teralya_schema_v1.5_APROBADO.sql |
| INF-06 | Diccionario de Datos | 1.3 | ✅ APROBADO POR CTO | docs/INF/INF-06_v1.3_Diccionario_de_Datos_APROBADO.md |
| INF-06-B | Addendum de cierre web | 1.0 | ✅ APROBADO POR CTO | docs/INF/INF-06-B_v1.0_Addendum_Cierre_Web_APROBADO.md |
| INF-06-C | Pagos, reparto y documentos económicos | 1.0 | ✅ APROBADO POR CEO | docs/INF/INF-06-C_v1.0_Addendum_Pagos_Stripe_Connect_APROBADO.md |
| INF-07 | Arquitectura Técnica Consolidada | 1.5 | ✅ APROBADO POR CTO Y CEO | docs/INF/INF-07_v1.5_Arquitectura_Tecnica_Consolidada.md |
| INF-08 | Especificación de APIs | 2.6 | ✅ APROBADO POR CTO | docs/INF/INF-08_v2.6_Especificacion_de_APIs.md |
| INF-08-B | APIs de pagos Stripe Connect | 1.0 | ✅ APROBADO POR CEO | docs/INF/INF-08-B_v1.0_Addendum_APIs_Pagos_Connect_APROBADO.md |
| INF-09 | Arquitectura Frontend | 1.1 | ✅ APROBADO POR CTO | docs/INF/INF-09_v1.1_Arquitectura_Frontend_APROBADO.md |
| INF-10 | Contrato Técnico de APIs | 1.1 | ✅ APROBADO POR CTO | docs/INF/INF-10_v1.1_Contrato_Tecnico_APIs_APROBADO.md |
| INF-10-A | Catálogo Normativo de DTO | 1.1 | ✅ APROBADO POR CTO | docs/INF/INF-10-A_v1.1_Catalogo_Normativo_DTO_APROBADO.md |
| OPENAPI | Contrato OpenAPI 3.1 | 1.2 | ✅ APROBADO POR CEO | docs/INF/openapi/teralya-openapi-v1.1.yaml |

## DECISION LOG

| Código | Nombre | Estado | Ubicación |
|---|---|---|---|
| DLOG | Decisiones 0001–0030 | ✅ OFICIAL | docs/DECISION_LOG/Decision_Log.md |
| DLOG-0031 | CFO y control centralizado de gastos; separación CFO/CTO | ✅ APROBADA POR CEO | docs/DECISION_LOG/DLOG-0031_CFO_y_Control_Centralizado_de_Gastos.md |

DLOG-0031 establece que ChatGPT asumirá en el futuro el rol de CFO y que Claude + Code asumirá el rol de CTO cuando pueda operar y publicar de extremo a extremo. El CFO centralizará finanzas y presupuesto; el CTO dirigirá web, plataforma, mantenimiento, infraestructura, agentes e IA técnica.

La incorporación definitiva del asistente de IA deberá registrarse como una nueva decisión cuando AI-01 cierre proveedor, privacidad, presupuesto, permisos y alcance técnico.

## ADR

| Código | Nombre | Estado | Ubicación |
|---|---|---|---|
| ADR-001 | Carrito de visitante | ✅ Aceptado | docs/ADR/ADR-001-Carrito-de-visitante.md |
| ADR-002 | Proveedor de identidad | ✅ Aceptado | docs/ADR/ADR-002-Proveedor-de-identidad.md |
| ADR-003 | Next.js App Router | ✅ Aceptado | docs/ADR/ADR-003-Nextjs-App-Router.md |
| ADR-004 | Topología del Frontend del MVP | ✅ Aceptado | docs/ADR/ADR-004-Topologia-Frontend-MVP.md |
| ADR-005 | AWS y Terraform | ⚪ Sustituido por ADR-006 | docs/ADR/ADR-005-AWS-Terraform.md |
| ADR-006 | Hetzner, Cloudflare y R2 | ✅ Aceptado | docs/ADR/ADR-006-Hetzner-Cloudflare-R2.md |

## LEGAL

| Código | Nombre | Versión | Estado | Ubicación |
|---|---|---|---|---|
| LEGAL-01 | Marco Legal y Fiscal UE | 1.0 | ✅ APROBADO PARA LA VERSIÓN ACTUAL | docs/LEGAL/LEGAL-01_Marco_Legal_Fiscal_UE.md |
| LEGAL-02 | Ayudas y Subvenciones | 1.0 | 🟡 BORRADOR | docs/LEGAL/LEGAL-02_Ayudas_y_Subvenciones.md |
| LEGAL-03 | Términos y Condiciones | 1.2 | ✅ APROBADO PARA LA VERSIÓN ACTUAL | docs/LEGAL/LEGAL-03_Terminos_y_Condiciones.md |
| LEGAL-04 | Privacidad y RGPD | 1.1 | ✅ APROBADO PARA LA VERSIÓN ACTUAL | docs/LEGAL/LEGAL-04_Politica_de_Privacidad_RGPD.md |
| LEGAL-05 | Cookies | 1.0 | ✅ APROBADO PARA LA VERSIÓN ACTUAL | docs/LEGAL/LEGAL-05_Politica_de_Cookies.md |
| LEGAL-06 | Mayoría de edad y alcohol | 1.0 | ✅ APROBADO PARA LA VERSIÓN ACTUAL | docs/LEGAL/LEGAL-06_Aviso_Mayoria_Edad_y_Condiciones_Alcohol.md |
| LEGAL-07 | Desistimiento y cancelación | 1.1 | ✅ APROBADO; IMPLEMENTACIÓN CERRADA | docs/LEGAL/LEGAL-07_Derecho_de_Desistimiento_y_Cancelacion.md |
| LEGAL-08 | Reembolsos e incidencias | 1.0 | ✅ APROBADO PARA LA VERSIÓN ACTUAL | docs/LEGAL/LEGAL-08_Politica_de_Reembolsos_e_Incidencias.md |
| LEGAL-09 | Condiciones de envío por Bodega | 1.2 | ✅ APROBADO; IMPLEMENTACIÓN CERRADA | docs/LEGAL/LEGAL-09_Condiciones_Envio_por_Bodega_Plantilla.md |

La implantación del agente requerirá revisar LEGAL-04 antes de almacenar conversaciones o preferencias.

## BIZ — Análisis de negocio y mercado

| Código | Nombre | Versión | Estado | Ubicación |
|---|---|---|---|---|
| BIZ-00 | Contexto compartido para análisis de negocio y mercado | 1.0 | ℹ️ ANALÍTICO, NO NORMATIVO | docs/BIZ/BIZ-00_Contexto_Compartido_Analisis.md |

Claude Code dispone además del agente persistente `.claude/agents/teralya-analyst.md`. Debe leer este índice y BIZ-00 antes de analizar negocio o mercado. Las hipótesis de catálogo, CAC o descuentos no constituyen decisiones aprobadas.

## UX

| Código | Nombre | Versión | Estado | Ubicación |
|---|---|---|---|---|
| UX-01 | Cierre UX de la web del MVP | 1.0 | ✅ APROBADO; MÓVIL ACEPTADO POR CEO EL 28/07/2026 | docs/UX/UX-01_v1.0_Cierre_Web_MVP.md |

## IA

| Código | Nombre | Versión | Estado | Ubicación |
|---|---|---|---|---|
| AI-01 | Asistente de IA para clientes | 1.0 | ▶ EN DESARROLLO | docs/AI/AI-01_v1.0_Asistente_IA_Clientes_EN_DESARROLLO.md |

## ORG

| Código | Nombre | Versión | Estado | Ubicación |
|---|---|---|---|---|
| ORG-01 | Teralya Control Room | 1.0 | ▶ EN DESARROLLO | docs/ORG/ORG-01_v1.0_Teralya_Control_Room_EN_DESARROLLO.md |

## OPS

| Código | Nombre | Versión | Estado | Ubicación |
|---|---|---|---|---|
| OPS-01 | Activación y validación de staging | 1.3 | ▶ EN EJECUCIÓN | docs/OPS/OPS-01_v1.0_Activacion_Staging.md |
| OPS-02 | Hoja de ruta de lanzamiento: catálogo real y cobro en vivo | 1.1 | ▶ APROBADO Y EN EJECUCIÓN | docs/OPS/OPS-02_v1.0_Hoja_de_Ruta_Lanzamiento_Catalogo_y_Cobro.md |

Evidencias vigentes: `docs/OPS/OPS-01_Evidencias_Staging_2026-07-20.md`. El gate de pagos está en `docs/OPS/OPS-01_Pagos_Stripe_Connect_2026-07-24.md` y su avance de Track B en `docs/OPS/OPS-02_Evidencias_Track_B_2026-08-22.md`.

## Estado operativo real

### Completado

- Backend contract-first API-001 a API-056.
- Frontend único para público, acceso, Comprador, Bodega, Administrador y sistema.
- Pagos Stripe Connect, reparto multi-bodega y documentos económicos implementados en código.
- Infraestructura de staging publicada y automatizada con Caddy, Cloudflare y reconciliación Hetzner.
- Versión móvil aceptada expresamente por el CEO en un teléfono real el 28/07/2026.
- FE-001 a FE-008 cerrados en código y con el gate móvil P0 cerrado.
- Contexto BIZ compartido y agente persistente de análisis integrados.
- Gobierno futuro CFO/CTO aprobado en DLOG-0031.
- Reverse proxy/TLS, aislamiento del origen, PostgreSQL/Redis no públicos y restauración de backup ya evidenciados; no deben reabrirse salvo regresión.

### Documentos actualmente en desarrollo / ejecución

- **AI-01 — Asistente de IA para clientes:** recomendación, comparación y ayuda de compra conectadas exclusivamente al catálogo real de Teralya. No se inicia implementación hasta cerrar proveedor, privacidad, presupuesto, permisos y arquitectura.
- **OPS-01 — Activación y validación de staging:** cierre de pagos, Seguridad y gates externos.
- **OPS-02 — Hoja de ruta de lanzamiento:** ejecuta en paralelo Track A de catálogo real y Track B de cobro en vivo.
- **ORG-01 — Control Room:** diseño del canal de coordinación entre agentes.

### Siguiente paso obligatorio

1. **Track A:** habilitar onboarding controlado de Bodegas fundadoras y comenzar carga de catálogo real sin esperar a Stripe live.
2. **Track B:** ejecutar y documentar el recorrido Stripe Connect multi-bodega E2E en staging y separar secretos test/live.
3. Iniciar cuanto antes revisión legal/fiscal externa y recopilación de datos fiscales de Teralya y Bodegas.

### Bloqueos abiertos

- **AI-01:** proveedor de IA, presupuesto, política RGPD de conversaciones, acceso a pedidos, herramientas autorizadas, permisos y escalado a soporte humano.
- **Pagos:** PR #108 pendiente de merge/despliegue; recorrido final contra Stripe test en staging; onboarding live y datos fiscales de las Bodegas.
- **Control Room:** conexión bidireccional ChatGPT-Claude y escritura real de Claude.
- **Seguridad:** aprobación formal de límites y ventanas de autenticación y recuperación.
- **Operación:** decisión del CEO ante cobro confirmado sin stock.
- **Legal/fiscal externo:** revisión antes de producción y ventas multi-país a escala.
- Producción permanece bloqueada hasta cerrar OPS-01.

## Regla de continuidad

CAP manda sobre INF. Los cambios de arquitectura requieren ADR. Los cambios económicos, de pagos, cancelación, carrito o logística requieren decisión registrada. AI-01 no se incorporará al producto ni al código hasta que su alcance y dependencias estén cerrados documentalmente y aprobados. BIZ informa decisiones, pero no las sustituye. OPS-02 secuencia trabajo existente y no amplía el MVP.
