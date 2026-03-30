# Formulario Web con JavaScript – Semana 2

## 📌 Descripción del proyecto

El presente proyecto consiste en el desarrollo de un formulario web interactivo, implementado utilizando HTML, CSS y JavaScript. El objetivo principal es aplicar validación de datos, manejo de eventos del DOM y programación asincrónica mediante promesas, simulando el envío de información a un servidor.

Este desarrollo representa un escenario real de interacción usuario-sistema, donde se controla la calidad de los datos ingresados y se proporciona retroalimentación inmediata al usuario.

---

## 🎯 Objetivo

Desarrollar un formulario web funcional que permita:

- Validar campos obligatorios (nombre, correo y mensaje)
- Verificar el formato del correo electrónico
- Implementar eventos del DOM
- Simular el envío de datos mediante una promesa
- Gestionar errores y mensajes de estado

---

## 🛠️ Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6)

---

## ⚙️ Funcionalidades implementadas

### ✔ Validación de datos
Se verifica que los campos no estén vacíos y que el correo tenga un formato válido mediante expresiones regulares.

### ✔ Eventos del DOM
Se utilizan los siguientes eventos:

- `input`: validación en tiempo real
- `blur`: validación al salir del campo
- `submit`: control del envío del formulario

### ✔ Programación asincrónica
Se implementa una promesa (`Promise`) con `setTimeout` de 2 segundos para simular el envío de datos.

El sistema puede responder con:
- Éxito (`resolve`)
- Error (`reject`)

### ✔ Control de errores
Se manejan los siguientes escenarios:

- Campos vacíos
- Correo inválido
- Error en el envío del formulario

Los mensajes son visibles para el usuario.

---

## 📂 Estructura del proyecto
