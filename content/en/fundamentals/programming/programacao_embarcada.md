---
id: programacao_embarcada
tipo: abordagem
source_hash: 598d081e5b4bee10f6c46b95d870672251861b8ea6096c419e738f3685f2329b
nome: "Embedded programming"
descricao: "Writing the program that lives inside a device, such as a sensor, a gate or a car, with little memory and direct contact with the physical world."
exemplo: "The thermostat reads the temperature every second and turns the heater on below 20 degrees. It does only that, for years, with nobody restarting it."
quando_usar:
  - "When the program controls or measures something physical"
  - "When the device must work without internet or on a battery"
quando_evitar:
  - "When an ordinary computer, or a mini PC, is enough: it is far simpler to program and update"
---
# Embedded programming

## The idea
Programming a computer is cooking in a restaurant kitchen. Programming a device is cooking **in a camping tent**: little space, little gas, and **nobody nearby to help**. You bring only what you will use.

```mermaid
flowchart TD
  L["Powered on"]:::base --> P["Prepares pins and sensors"]:::base
  P --> S["Reads the sensor"]:::foco
  S --> D{"Below 20 degrees?"}:::foco
  D -- "yes" --> A["Turns the heater on"]:::bom
  D -- "no" --> B["Turns the heater off"]:::base
  A --> E["Waits one second"]:::base
  B --> E
  E --> S
  linkStyle default stroke:#8a94a6,stroke-width:2px
  classDef base fill:#e8eefc,stroke:#3b5bdb,color:#1f1f1f
  classDef foco fill:#fff4d6,stroke:#b7791f,color:#1f1f1f
  classDef bom fill:#e6f4ea,stroke:#1e7f45,color:#1f1f1f
```

Notice: **there is no end**. The program runs while there is power.

## What changes compared with a computer
- **Microcontroller:** processor, memory and pins on a single chip, cheap and economical.
- **Memory:** from a few thousand to a few million bytes. A photo from your phone may not fit.
- **Operating system:** often there is none. Your program is the only one.
- **Pins:** the code switches and reads electricity. A pin turned on lights a lamp.
- **Time:** right but late may be wrong. Think of an airbag.

## Which language to use
- **C and C++:** the most used. Almost every chip has tools for them.
- **Rust:** the same reach, with more protection against memory errors. Check first whether your chip is supported.
- **MicroPython:** Python for devices. Great for learning and prototypes, and it takes more memory.
- **Assembly:** only in small, very specific pieces.

## How to start
1. Buy a simple study board, with a USB port.
2. Make a light blink. It is the "hello, world" here.
3. Read a button. Then, a temperature sensor.
4. Join the two: the sensor decides, the light answers.
5. Unplug it from the computer and use a battery. How long does it last?

Work with low voltage. Nothing plugged into the wall without someone who understands it.

## Common mistakes
- Stopping everything to wait. During the wait, the device does not see the button.
- Thinking one button press is a single signal. The contact bounces and creates several.
- Delivering without a way to update. The defect will live there forever.
- Using the same factory password on every device.

## For experienced readers
- An interrupt must be short: note that it happened and handle it in the main loop. Protect what both sides read.
- Avoid requesting memory during use. After months, it fragments and a request fails.
- Turn on the **watchdog**, which restarts the device if the program freezes. Only report being alive when the work really moved forward.
- Remote updates need a signature, two copies and automatic return. A power cut halfway is a normal case.
- More than one task with a deadline? Consider a real-time system before inventing a scheduler.

## Next step
Understand what the operating system does for you when there is one: [[processo_e_memoria|Process and memory]].

Related: [[do_codigo_a_maquina|From code to machine]], [[linguagens_de_programacao|Types of language]] and [[condicao_de_corrida|Race condition]].
