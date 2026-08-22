# OPS-02 — Evidencias de Track B

**Fecha:** 22/08/2026  
**Estado:** EVIDENCIA TÉCNICA PARCIAL; STRIPE TEST REAL EN STAGING PENDIENTE  
**PR oficial:** https://github.com/viniaiexport/teralya/pull/108  
**Commit verificado:** `b0104c2fb4894c3a4d40df0e0762d2afce215a6a`

## Alcance verificado

La ejecución cubre exclusivamente los gates ya aprobados en OPS-01, OPS-02, DLOG-0030, INF-06-C e INF-08-B. No modifica la regla económica, las rutas ni el alcance del MVP.

## Estado observado de staging

- `https://staging.teralya.eu/health/ready` respondió `{"status":"ready","checks":{"database":"up","redis":"up"}}` el 22/08/2026.
- La página publicada declaró el commit `25bfee0dde01784b84632e600e02d81903d07b46`.
- El catálogo público devolvió `0 vinos encontrados`.
- No existía una sesión autorizada ni dos Bodegas con Stripe Connect test y vinos publicables disponibles para ejecutar el cobro real.

Conclusión: la infraestructura de staging sigue operativa y no existe evidencia de regresión en Caddy, TLS o Hetzner. El recorrido real contra Stripe test no se ejecutó y permanece abierto.

## Cambios técnicos de la PR #108

- Añade `STRIPE_MODE=test|live` y valida su coherencia con el prefijo de `STRIPE_SECRET_KEY`.
- Staging queda declarado como `test`; la plantilla de producción queda declarada como `live`.
- El webhook rechaza eventos cuyo campo `livemode` contradice el modo configurado.
- Amplía el E2E multi-bodega para verificar:
  - dos SubPedidos y dos transferencias;
  - comisión agregada de `3,86 EUR` y reparto de `28,14 EUR` en el fixture aprobado;
  - un justificante de Comprador, dos liquidaciones y dos documentos de comisión;
  - aislamiento: una Bodega recibe `403` al solicitar la liquidación de la otra;
  - dos reversiones previas a un único reembolso;
  - anulación de los cinco documentos económicos;
  - `total_repartido=0`, `total_reembolsado=32,00 EUR` y stock restaurado una sola vez;
  - repetición de la cancelación sin nuevas operaciones económicas.
- Fija `nanoid` en `3.3.18` tras detectar una vulnerabilidad alta en la versión `3.3.16`.
- Incorpora `npm audit --omit=dev --audit-level=high` como gate de CI.

## Resultados reproducibles

### Local

- 18 pruebas focalizadas: aprobadas.
- Lint backend: aprobado.
- Build TypeScript backend: aprobado.
- `npm audit --omit=dev --audit-level=high`: 0 vulnerabilidades.

### CI con servicios reales

Ejecución final: https://github.com/irocadetogores/teralya/actions/runs/32569422618

- PostgreSQL 16 y Redis 7: inicializados correctamente.
- Esquema aprobado e incremental migrations: aplicados y reaplicados de forma idempotente.
- Backend: 45 archivos y 221 pruebas aprobadas.
- Lint y build backend: aprobados.
- Audit de dependencias de producción: 0 vulnerabilidades; gate incorporado al workflow.
- Contrato OpenAPI regenerado sin diferencias y validado.
- Frontend: aprobado en https://github.com/irocadetogores/teralya/actions/runs/32569300666.
- Infraestructura: aprobada en https://github.com/irocadetogores/teralya/actions/runs/32569300673.

El workflow de imágenes del fork construyó hasta la fase de publicación, pero no pudo escribir en `ghcr.io/viniaiexport/*` porque el token del fork carece de permisos sobre los paquetes de la organización. No es una regresión del código ni sustituye la ejecución oficial de la PR, que requiere aprobación de un mantenedor.

## Gate que permanece abierto

Para cerrar Track B aún es obligatorio:

1. aprobar y fusionar la PR #108;
2. desplegarla en staging;
3. preparar dos Bodegas Connect en modo test y dos vinos publicados;
4. realizar un único cobro real de prueba y contrastar en Stripe las dos transferencias;
5. repetir el webhook real y ejecutar la cancelación/reembolso real;
6. capturar identificadores Stripe test y resultados de base de datos sin publicar secretos;
7. mantener abiertos los gates live externos, fiscales, de Seguridad y la decisión de stock ya enumerados en OPS-02.

Hasta completar esos pasos, producción continúa bloqueada por OPS-01.
