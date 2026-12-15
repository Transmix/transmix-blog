---
title: "Ford F-150 2003 Diagramas Eléctricos PCM y Transmisión"
description: "Diagramas eléctricos de la PCM y de la transmisión automática: solenoides de cambio, EPC, TFT, OSS, sensor de rango (TR) y alimentaciones."
category: "Diagramas Eléctricos"
image: "/ford-f150-2003-diagramas.svg"
pubDate: 2026-12-15
---

# Ford F-150 2003 Diagramas Eléctricos

Diagramas de referencia del circuito de la **PCM** y de la **transmisión automática** de la Ford F-150 2003. Sirven para revisar continuidad, alimentaciones y tierras, y para medir los sensores y solenoides cuando hay códigos de falla de la transmisión o del motor.

## Circuitos principales de la transmisión

| Circuito | Función |
| --- | --- |
| **SHIFT SOL A / SHIFT SOL B** | Solenoides de cambio: controlan el paso entre velocidades. |
| **EPC SOL** | Solenoide de control de presión electrónica (presión de línea). |
| **TFT** | Sensor de temperatura del aceite de la transmisión. |
| **OSS (+)** | Sensor de velocidad de salida. |
| **TR1, TR2, TR4** | Sensor de rango de la transmisión (posición de la palanca P, R, N, D, 2, 1). |
| **TCS** | Botón de control de la transmisión (Overdrive). |
| **TRANS CTRL IND** | Indicador de control de la transmisión en el tablero. |
| **4X4 LOW SW** | Interruptor de 4x4 baja. |

## Diagrama 1: PCM, sensor de rango y solenoides de cambio

Incluye los solenoides de cambio A y B, el sensor de rango (TR) con las posiciones de la palanca, TFT, MAF, IAT, CKP, las bobinas de encendido, el conector de diagnóstico (DLC) y las tierras de la PCM.

![Diagrama 1 Ford F-150 2003](../../assets/americanos/ford/f150/2003/diagram_1.svg)

## Diagrama 2: Alimentaciones, fusibles y tablero

Muestra los fusibles de 15A y 20A, el relevador, la alimentación **HOT AT ALL TIMES**, el sensor de velocidad del vehículo (VSS), el indicador de **CHECK** y el nivel de combustible.

![Diagrama 2 Ford F-150 2003](../../assets/americanos/ford/f150/2003/diagram_2.svg)

## Diagrama 3: Conectores y distribución

Muestra la distribución de pines de los conectores y la alimentación de los motores y actuadores del circuito.

![Diagrama 3 Ford F-150 2003](../../assets/americanos/ford/f150/2003/diagram_3.svg)

## Diagrama 4: PCM, inyectores, sensores de oxígeno y EPC

Incluye los inyectores, los sensores de oxígeno (HO2S) y sus calefactores, el control de la bomba de combustible, el sensor de posición de la leva, el MAF, el TP, el interruptor del pedal de freno (BPP), la válvula IAC, el **OSS**, el **EPC SOL**, el indicador **TRANS CTRL IND** y las referencias de 5V.

![Diagrama 4 Ford F-150 2003](../../assets/americanos/ford/f150/2003/diagram_4.svg)

## Recomendaciones de diagnóstico

- Antes de cambiar un solenoide, revisa la alimentación (VPWR) y las tierras de la PCM (PWR GND, CASE GND).
- Si la transmisión no hace cambios o entra en modo de emergencia, mide la resistencia de **SHIFT SOL A**, **SHIFT SOL B** y **EPC** en el conector de la transmisión y compárala con los valores del manual.
- Si hay códigos del sensor de rango, revisa las señales **TR1, TR2 y TR4** en cada posición de la palanca.
- Si el TFT marca una temperatura incorrecta, la PCM puede alterar la presión y la calidad de los cambios.

Gracias por su visita. Si tiene alguna duda, envíe un correo a _richard.transmix@gmail.com_.
