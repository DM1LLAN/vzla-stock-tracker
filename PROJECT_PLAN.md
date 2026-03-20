# 🚀 Proyecto: VZLA Stock Tracker (Hackatón CubePath 2026)

## 📌 Visión General
Una plataforma de gestión de portafolio para la Bolsa de Valores de Caracas (BVC) que calcula la rentabilidad REAL. El sistema contrastará el valor nominal (Bs.) frente al valor real (USD) utilizando tasas históricas de cambio (BCV/Paralelo) para determinar si el inversionista realmente está ganando poder adquisitivo o solo ajustándose a la inflación.

## 🛠️ Stack Tecnológico (Single-Server Architecture)
Para optimizar el servidor Nano de CubePath, utilizaremos:
- **Frontend:** Astro (SSG/SSR) + Tailwind CSS + Lucid Icons.
- **Backend:** Node.js con Fastify (Rápido y ligero).
- **Base de Datos:** PostgreSQL (Relacional para transacciones financieras).
- **Visualización:** Chart.js (Gráficas de rendimiento).
- **Despliegue:** Docker + Docker Compose (Todo en un solo contenedor).

## 🏗️ Modelo de Datos (Esquema PostgreSQL)
Necesitamos 3 tablas principales:
1. **`assets`**: (Ticker, Nombre de la empresa, Sector).
2. **`history_prices`**: (Asset_id, Precio_Bs, Precio_USD, Tasa_Cambio, Fecha).
3. **`user_transactions`**: (Tipo: Compra/Venta, Cantidad, Precio_Bs, Comisión, Fecha).

## 📋 Flujo de Funcionalidades (MVP)
1. **Dashboard Principal:** - Balance total en USD y Bs.
   - Gráfica de "Rentabilidad Real" (Línea de inversión vs. Línea de inflación).
2. **Gestión de Portafolio:**
   - Formulario para añadir compras de acciones.
   - Cálculo automático de la tasa de cambio histórica al momento de la compra.
3. **Monitor de Mercado:**
   - Web Scraping simple de la web de la BVC para obtener precios de cierre.
   - Integración de API/Scraping para el valor del Dólar (BCV).

## 🗓️ Cronograma de Ejecución (Deadline: 30 Marzo)
- **Fase 1 (Día 1-3):** Setup de Docker y Base de Datos. Estructura del Backend.
- **Fase 2 (Día 4-7):** Lógica de cálculo (Conversión Bs/USD) y carga de datos históricos iniciales.
- **Fase 3 (Día 8-10):** Desarrollo de Interfaz (Astro) y Gráficas.
- **Fase 4 (Día 11-12):** Despliegue en CubePath y documentación del README para el concurso.

## 🎯 Criterios de Éxito (Hackatón)
- **UX:** Interfaz limpia, modo oscuro, intuitiva para el inversor venezolano.
- **Utilidad:** Resolver la duda eterna: "¿Estoy ganando dinero o solo sube el número en bolívares?".
- **Técnica:** Despliegue optimizado en CubePath usando un solo servidor para App + DB.
