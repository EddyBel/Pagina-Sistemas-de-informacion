export interface ContentPage {
  id: string;
  title: string;
  parent?: string;
  content: string;
  order: number;
  cover?: string;
}

export const content: ContentPage[] = [
  {
    id: "5",
    title: "Módulo 5: Métricas para la evaluación",
    order: 0,
    cover: "https://f.hubspotusercontent00.net/hubfs/53/metricas-marketing.jpg",
    content: `# Módulo 5: Métricas para la evaluación del análisis de un sistema de información

## Contenido

- 5.1 Métricas del modelo de análisis
  - 5.1.1 Métricas basadas en la función
  - 5.1.2 La métrica bang
  - 5.1.3 Métricas de la calidad de la especificación
- 5.2 Revisiones técnicas formales
  - 5.2.1 La reunión de revisión
  - 5.2.2 Registro e informe de la revisión
  - 5.2.3 Directrices para la revisión`,
  },
  {
    id: "5.1",
    title: "5.1 Métricas del modelo de análisis",
    parent: "5",
    order: 1,
    cover:
      "https://seomalaga.com/wp-content/uploads/2023/12/Como-interpretar-las-metricas-en-el-Analisis-de-Datos-1024x683.webp",
    content: `# 5.1 Métricas del modelo de análisis

Las métricas permiten evaluar la calidad y eficiencia del análisis de sistemas de información. Ayudan a identificar áreas de mejora y asegurar que el sistema cumpla con los requisitos.

![](https://cdn2.hubspot.net/hubfs/3993861/kpis-metricas-ecommerce-1.png)

## Objetivos principales

- Evaluar la calidad del análisis
- Identificar áreas de mejora
- Asegurar el cumplimiento de requisitos
- Medir la eficiencia del sistema

> **Nota importante:** Las métricas son herramientas fundamentales para garantizar que el sistema de información cumpla con los estándares de calidad esperados.`,
  },
  {
    id: "5.1.1",
    title: "5.1.1 Métricas basadas en la función",
    parent: "5.1",
    order: 2,
    cover:
      "https://blog.invgate.com/hubfs/metricas-de-help-desk-mas-importantes-para-medir-el-rendimiento.jpg",
    content: `# 5.1.1 Métricas basadas en la función

Las métricas basadas en la función evalúan el sistema según las funciones que realiza. Se centran en la cantidad y complejidad de las funciones implementadas.

## Componentes principales

- **Procesos:** Operaciones principales del sistema
- **Entradas:** Datos que recibe el sistema
- **Salidas:** Información que genera el sistema
- **Consultas:** Peticiones de información
- **Archivos:** Bases de datos y almacenamiento

## Ejemplos prácticos

### 1. Número de procesos

**Ejemplo:** Un sistema de nómina tiene 5 procesos principales:
- Registro de empleados
- Cálculo de sueldos
- Generación de recibos
- Reporte de impuestos
- Actualización de datos

**Métrica:** El sistema implementa 5 procesos clave.

### 2. Cantidad de entradas

**Ejemplo:** En un sistema de inventarios, las entradas pueden ser:
- Código de producto
- Cantidad
- Fecha de ingreso
- Proveedor
- Ubicación

**Métrica:** El sistema requiere 5 tipos de datos de entrada para cada registro.

### 3. Cantidad de salidas

**Ejemplo:** Un sistema de ventas genera:
- Reportes de ventas diarias
- Reportes mensuales
- Inventario restante
- Facturas

**Métrica:** El sistema produce 4 tipos de salidas principales.

### 4. Número de consultas

**Ejemplo:** Un sistema académico permite consultar:
- Calificaciones
- Horarios
- Historial académico
- Adeudos

**Métrica:** El sistema ofrece 4 consultas diferentes para los usuarios.

### 5. Cantidad de archivos o bases de datos

**Ejemplo:** Un sistema de recursos humanos utiliza archivos para:
- Empleados
- Nómina
- Asistencia
- Evaluaciones

**Métrica:** El sistema gestiona 4 archivos o bases de datos principales.
![](https://img.freepik.com/free-vector/business-process-concept-illustration_114360-3953.jpg?w=740)
`,
  },
  {
    id: "5.1.2",
    title: "5.1.2 La métrica bang",
    parent: "5.1",
    order: 3,
    cover:
      "https://media.licdn.com/dms/image/v2/D4D12AQHxjkZKA7YTfQ/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1694377845956?e=2147483647&v=beta&t=dAHBUvKVeCXUMRpr2jHDfklEw7coVQu3xWJIkdADOso",
    content: `# 5.1.2 La métrica bang

La métrica bang es una métrica específica que mide el **"valor"** o **impacto** de las funciones del sistema. Se utiliza para cuantificar el beneficio que aporta cada función al usuario final y ayuda a priorizar el desarrollo y la mejora de funciones clave.

![](https://psiconetwork.com/wp-content/uploads/2021/06/brain-4260689_1280.jpg)

## ¿Cómo se calcula la métrica bang?

### Paso 1: Identifica las funciones principales del sistema

Haz una lista de todas las funciones que el sistema realiza:
- Registro de usuarios
- Generación de reportes
- Consulta de datos
- Etc.

### Paso 2: Asigna un valor o peso a cada función

Este valor representa la importancia o el beneficio que aporta cada función al usuario.

El valor puede ser asignado por:
- El equipo de desarrollo
- Los usuarios
- Mediante encuestas

**Escala sugerida:** De 1 a 5, donde:
- 1 = Poco importante
- 5 = Muy importante

### Paso 3: Suma los valores de todas las funciones

El resultado total te da el **"bang"** del sistema, es decir, el impacto global de sus funciones.

## Ejemplo práctico

Supón que un sistema tiene las siguientes funciones y valores asignados:

| Función | Valor (bang) |
|---------|-------------|
| Registro de empleados | 4 |
| Cálculo de sueldos | 5 |
| Generación de recibos | 3 |
| Reporte de impuestos | 4 |
| Actualización de datos | 2 |

### Cálculo:

\`\`\`
Bang total = 4 + 5 + 3 + 4 + 2 = 18
\`\`\`

> **Conclusión:** Este sistema tiene un valor total de 18 puntos, lo que indica el impacto global de todas sus funciones. Las funciones con mayor valor (como "Cálculo de sueldos" con 5 puntos) deben ser prioritarias en el desarrollo.`,
  },
  {
    id: "5.1.3",
    title: "5.1.3 Métricas de la calidad de la especificación",
    parent: "5.1",
    order: 4,
    cover:
      "https://qa-retos-operaciones-logistica.eae.es/wp-content/uploads/2021/02/iStock-1363599342-1-1024x718.jpg",
    content: `# 5.1.3 Métricas de la calidad de la especificación

Estas métricas evalúan la **claridad**, **precisión** y **completitud** de la documentación del sistema. Incluyen aspectos como la ausencia de ambigüedades, la consistencia y la cobertura de requisitos.

> Una especificación de calidad facilita el desarrollo y mantenimiento del sistema.

## Ejemplos de métricas de calidad

### 1. Claridad

**¿La documentación es fácil de entender para todos los involucrados?**

**Ejemplo:** El manual de usuario utiliza lenguaje sencillo y diagramas explicativos, evitando tecnicismos innecesarios.

### 2. Precisión

**¿Las especificaciones describen exactamente lo que debe hacer el sistema, sin ambigüedades?**

**Ejemplo:** El documento de requisitos indica que el sistema debe calcular el sueldo neto considerando deducciones específicas, y detalla cada fórmula utilizada.

### 3. Completitud

**¿La documentación cubre todos los requisitos y escenarios posibles?**

**Ejemplo:** El análisis incluye casos de uso para:
- Usuarios normales
- Administradores
- Situaciones excepcionales (como errores de ingreso de datos)

### 4. Consistencia

**¿No hay contradicciones entre diferentes partes de la documentación?**

**Ejemplo:** El diagrama de flujo y la descripción textual coinciden en los pasos para registrar un nuevo empleado.

### 5. Ausencia de ambigüedades

**¿Las instrucciones y requisitos son claros y no dejan lugar a interpretaciones diferentes?**

**Ejemplo:** El requisito "el sistema debe permitir la consulta de historial académico" especifica qué datos se mostrarán y a qué usuarios.

---

Estas métricas ayudan a asegurar que la documentación del sistema sea útil, precisa y facilite tanto el desarrollo como el mantenimiento futuro.

`,
  },
  {
    id: "5.2",
    title: "5.2 Revisiones técnicas formales",
    parent: "5",
    order: 5,
    cover:
      "https://kinsta.com/es/wp-content/uploads/sites/8/2020/04/herramientas-de-revision-de-codigo.png",
    content: `# 5.2 Revisiones técnicas formales

Las revisiones técnicas formales son procesos estructurados para evaluar el trabajo realizado en el análisis y diseño del sistema, buscando errores y oportunidades de mejora antes de avanzar a etapas posteriores.

![](https://www.justinmind.com/wp-content/uploads/2020/07/gathering-requirements-guide.png)

## Objetivos principales

- Detectar errores tempranos en el desarrollo
- Validar requisitos y especificaciones
- Mejorar la calidad del sistema
- Facilitar la comunicación entre el equipo
- Asegurar que se cumplan los estándares

## Componentes de una revisión formal

1. **La reunión de revisión**
2. **Registro e informe de la revisión**
3. **Directrices para la revisión**

> **Beneficio clave:** Las revisiones técnicas formales reducen significativamente el costo de corregir errores al detectarlos en etapas tempranas del desarrollo.`,
  },
  {
    id: "5.2.1",
    title: "5.2.1 La reunión de revisión",
    parent: "5.2",
    order: 6,
    cover:
      "https://spanish.entrepreneur.com/wp-content/uploads/sites/3/2023/01/1672764663-shutterstock-751109761.jpg",
    content: `# 5.2.1 La reunión de revisión

La reunión de revisión es una junta formal donde el equipo analiza el trabajo realizado. Participan analistas, desarrolladores y, a veces, usuarios. Se revisan documentos, diagramas y especificaciones.

## Ejemplo de reunión de revisión

### Contexto

El equipo de desarrollo de un sistema escolar ha terminado el análisis y diseño de la funcionalidad para la inscripción de alumnos en materias.

### Participantes

- Analistas de sistemas
- Desarrolladores
- Representante de usuarios (personal administrativo escolar)

### Desarrollo de la reunión

### 1. Preparación previa

Todos los participantes reciben los documentos de análisis y los diagramas de flujo antes de la reunión para revisarlos individualmente.

### 2. Revisión formal

Durante la reunión, el equipo analiza cada documento y diagrama, verificando que los requisitos estén completos, claros y sin ambigüedades.

### 3. Detección de errores y mejoras

- Se identifican inconsistencias entre el diagrama de flujo y la descripción textual del proceso de inscripción
- Se detecta que falta considerar el caso de alumnos con materias reprobadas

### 4. Registro de hallazgos

Se documentan los errores encontrados y se sugieren mejoras, como agregar validaciones para alumnos con materias pendientes.

### 5. Conclusiones y acuerdos

Se acuerda modificar la documentación y los diagramas, y realizar una nueva revisión después de los cambios.

### Resultado

El informe de la reunión incluye:
- Los errores detectados
- Las recomendaciones
- Los responsables de realizar las correcciones

> Este proceso asegura que el sistema escolar cumpla con los requisitos y sea más robusto antes de avanzar a la siguiente etapa.`,
  },
  {
    id: "5.2.2",
    title: "5.2.2 Registro e informe de la revisión",
    parent: "5.2",
    order: 7,
    cover:
      "https://financialcrimeacademy.org/wp-content/uploads/2022/07/2-8-1024x576.jpg",
    content: `# 5.2.2 Registro e informe de la revisión

El registro e informe documenta los hallazgos, errores detectados y recomendaciones. El informe sirve como referencia para corregir problemas y mejorar procesos futuros.

## Ejemplo de registro e informe de la revisión

### Información general

- **Sistema revisado:** Módulo de inscripción de alumnos en materias
- **Fecha de la revisión:** 3 de diciembre de 2025

### Participantes

- Analista de sistemas
- Desarrollador
- Representante administrativo escolar

### Hallazgos y errores detectados

1. Inconsistencia entre el diagrama de flujo y la descripción textual del proceso de inscripción
2. Falta de validación para alumnos con materias reprobadas
3. Ambigüedad en el requisito sobre la consulta de historial académico

### Recomendaciones

1. **Modificar el diagrama de flujo** para que coincida con la descripción textual
2. **Agregar validaciones** para impedir la inscripción de alumnos con materias pendientes
3. **Especificar en el requisito** qué datos se mostrarán en la consulta de historial académico y a qué usuarios estará disponible

### Responsables de corrección

- **Analista de sistemas:** actualización de documentación
- **Desarrollador:** ajuste en el diseño y validaciones

### Acuerdos y seguimiento

- Realizar una nueva revisión después de implementar los cambios
- Compartir el informe con todos los participantes y responsables

---

> Este informe documenta los errores encontrados, las recomendaciones y los responsables de realizar las correcciones, sirviendo como referencia para mejorar el sistema escolar antes de avanzar a la siguiente etapa.`,
  },
  {
    id: "5.2.3",
    title: "5.2.3 Directrices para la revisión",
    parent: "5.2",
    order: 8,
    cover:
      "https://static.tildacdn.com/tild3562-3166-4335-a434-656461303863/Publishing_in_a_Pand.jpg",
    content: `# 5.2.3 Directrices para la revisión

Las directrices son reglas y buenas prácticas para que las revisiones sean efectivas. Incluyen la preparación previa, la participación activa de todos los miembros y el enfoque en la mejora continua.

## Directrices principales

### 1. Preparación previa

- Todos los participantes deben recibir los documentos y diagramas a revisar antes de la reunión
- Cada miembro debe analizar individualmente los materiales y anotar dudas o posibles errores

### 2. Participación activa

- Se espera que todos los asistentes contribuyan con observaciones, preguntas y sugerencias
- Las opiniones de usuarios finales son especialmente valiosas para detectar problemas prácticos

### 3. Enfoque en la mejora continua

- La revisión debe centrarse en identificar errores, inconsistencias y oportunidades de mejora
- Se deben registrar todas las observaciones y recomendaciones para futuras acciones

### 4. Registro de hallazgos

- Documentar los errores detectados, las recomendaciones y los responsables de corregirlos
- Elaborar un informe claro y accesible para todos los participantes

### 5. Seguimiento

- Establecer acuerdos sobre las correcciones a realizar
- Programar una nueva revisión si es necesario
- Compartir el informe y dar seguimiento a los compromisos asumidos

---

> **Resultado:** Estas directrices ayudan a que las revisiones sean efectivas, organizadas y orientadas a mejorar la calidad del sistema antes de avanzar a etapas posteriores.`,
  },
];
