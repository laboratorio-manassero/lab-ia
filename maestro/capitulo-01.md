# CAPÍTULO 1
## FUNDAMENTOS GEOMÉTRICOS Y ESTRUCTURA OPERATORIAL DE LA VARIEDAD DEL OVILLO DE MANASSERO

---

### 1.1 Marco Geométrico Global y Tensor Métrico

El punto de partida del presente tratado es la construcción de un espacio de configuración continuo que encapsule la dinamica espectral y las simetrías subyacentes a la distribución de los ceros no triviales de la función zeta de Riemann $\zeta(s)$. Definimos la variedad primaria del Ovillo de Manassero como un objeto bidimensional diferenciable equipado con una métrica riemanniana pseudopositiva y de curvatura estrictamente negativa en el seno de su región central.

#### Definición 1.1.1 (Variedad de Manassero).
Sea $\mathcal{M} = \mathbb{R}_+ \times \mathbb{R} = \{ (u,v) \in \mathbb{R}^2 \mid u > 0, \, v \in \mathbb{R} \}$ una variedad diferenciable bidimensional orientable de clase $C^\infty$. Definimos el tensor métrico riemanniano $g \in \Gamma(\operatorname{Sym}^2 T^*\mathcal{M})$ mediante la combinación cuadrática en coordenadas globales $(u,v)$:

$$g = g_{uu}(u,v) \, du \otimes du + g_{vv}(u,v) \, dv \otimes dv = \frac{Q(u,v)}{4} \, du^2 + dv^2$$

donde la función de escala métrica $Q: \mathcal{M} \to \mathbb{R}^+$ viene dada por la forma cuadrática modificada:

$$Q(u,v) = 4a^2(1+u^2) + v^2$$

con parámetro característico de escala $a = \frac{R_{\max} L}{2\pi} > 0$, representando $R_{\max}$ y $L$ las constantes fundamentales de confinamiento hiperbólico del modelo.

En la representación matricial referida a la base del cotangente $\{du, dv\}$, el tensor métrico $g_{ij}$ y su tensor inverso (métrica dual) $g^{ij}$ se expresan como:

$$[g_{ij}] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \qquad [g^{ij}] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

#### Proposición 1.1.2 (Medida de Volumen Riemanniana).
El determinante del tensor métrico $g$ es estrictamente positivo en todo punto de $\mathcal{M}$ y viene dado por:

$$\det(g) = g_{uu} g_{vv} - g_{uv}^2 = \frac{Q(u,v)}{4} \cdot 1 - 0 = \frac{Q(u,v)}{4}$$

La forma de volumen canónica asociada a la variedad $(\mathcal{M}, g)$, denotada por $d\mu_g \in \Omega^2(\mathcal{M})$, es la 2-forma autodual:

$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \, dv$$

*Demostración.* La expresión se deriva directamente del álgebra exterior sobre variedades riemannianas pseudo-ortogonales, donde $d\mu_g = \sqrt{|g|} \, dx^1 \wedge dx^2$. Dado que $Q(u,v) \ge 4a^2 > 0$ para todo $(u,v) \in \mathcal{M}$, la función determinante no posee singularidades en el interior del dominio, asegurando la regularidad de la medida en todo $\mathcal{M}$. $\blacksquare$

---

### 1.2 Análisis de Curvatura e Hiperbolicidad Estructural

La naturaleza espectral del operador diferencial asociado al Ovillo depende críticamente de la curvatura intrínseca de la variedad $(\mathcal{M}, g)$.

#### Teorema 1.2.1 (Curvatura Gaussiana Estricta de la Variedad).
La curvatura gaussiana $K(u,v)$ de la variedad del Ovillo de Manassero $(\mathcal{M}, g)$ es estrictamente negativa en todo el dominio $\mathcal{M}$.

*Demostración.* Para un sistema de coordenadas donde la métrica es diagonal de la forma $g = E(u,v) \, du^2 + G(u,v) \, dv^2$, la curvatura gaussiana $K(u,v)$ se calcula exactamente mediante la expresión analítica:

$$K(u,v) = -\frac{1}{2\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left( \frac{\partial_v E}{\sqrt{EG}} \right) + \frac{\partial}{\partial u}\left( \frac{\partial_u G}{\sqrt{EG}} \right) \right]$$

Identificando nuestros coeficientes métricos:

$$E(u,v) = \frac{Q(u,v)}{4}, \qquad G(u,v) = 1, \qquad \sqrt{EG} = \frac{\sqrt{Q(u,v)}}{2}$$

Dado que $G(u,v) = 1$ es constante respecto de $u$, la derivada parcial $\partial_u G = 0$, anulando completamente el segundo término de la suma. Procedemos a evaluar el primer término:

$$\partial_v E = \frac{\partial_v Q(u,v)}{4} = \frac{\partial}{\partial v} \left( \frac{4a^2(1+u^2) + v^2}{4} \right) = \frac{2v}{4} = \frac{v}{2}$$

Sustituyendo $\partial_v E$ y $\sqrt{EG}$ en el cociente interno:

$$\frac{\partial_v E}{\sqrt{EG}} = \frac{v / 2}{\sqrt{Q(u,v)} / 2} = \frac{v}{\sqrt{Q(u,v)}}$$

Calculando la derivada parcial respecto a $v$ de dicho cociente mediante la regla del cociente:

$$\frac{\partial}{\partial v} \left( \frac{v}{\sqrt{Q(u,v)}} \right) = \frac{\sqrt{Q(u,v)} \cdot 1 - v \cdot \frac{\partial}{\partial v}\left(\sqrt{Q(u,v)}\right)}{Q(u,v)}$$

Dado que $\partial_v \sqrt{Q(u,v)} = \frac{2v}{2\sqrt{Q(u,v)}} = \frac{v}{\sqrt{Q(u,v)}}$, sustituimos este resultado:

$$\frac{\partial}{\partial v} \left( \frac{v}{\sqrt{Q(u,v)}} \right) = \frac{\sqrt{Q(u,v)} - \frac{v^2}{\sqrt{Q(u,v)}}}{Q(u,v)} = \frac{\frac{Q(u,v) - v^2}{\sqrt{Q(u,v)}}}{Q(u,v)} = \frac{Q(u,v) - v^2}{[Q(u,v)]^{3/2}}$$

Sustituyendo la definición de $Q(u,v) = 4a^2(1+u^2) + v^2$, observamos que $Q(u,v) - v^2 = 4a^2(1+u^2)$. Por lo tanto:

$$\frac{\partial}{\partial v} \left( \frac{v}{\sqrt{Q(u,v)}} \right) = \frac{4a^2(1+u^2)}{[Q(u,v)]^{3/2}}$$

Finalmente, introducimos este valor en la fórmula de la curvatura gaussiana $K(u,v)$:

$$K(u,v) = -\frac{1}{2 \left( \frac{\sqrt{Q(u,v)}}{2} \right)} \left[ \frac{4a^2(1+u^2)}{[Q(u,v)]^{3/2}} \right] = -\frac{1}{\sqrt{Q(u,v)}} \cdot \frac{4a^2(1+u^2)}{[Q(u,v)]^{3/2}} = -\frac{4a^2(1+u^2)}{[Q(u,v)]^2}$$

Dado que $a > 0$ y $u \in (0, \infty)$, el numerador satisface $4a^2(1+u^2) \ge 4a^2 > 0$. De forma idéntica, el denominador $[Q(u,v)]^2 > 0$ en todo punto de $\mathcal{M}$. En consecuencia, deducimos:

$$K(u,v) < 0 \quad \forall (u,v) \in \mathcal{M}$$

demostrando que la variedad es globalmente de curvatura negativa. $\blacksquare$

#### Corolario 1.2.2 (Hiperbolicidad sobre la Geodésica Central).
A lo largo de la geodésica central definida por el subconjunto unidimensional $\gamma_0 = \{ (u,0) \in \mathcal{M} \mid u > 0 \}$, la curvatura de Gauss adopta la forma simplificada:

$$K(u,0) = -\frac{4a^2(1+u^2)}{[4a^2(1+u^2)]^2} = -\frac{1}{4a^2(1+u^2)}$$

Esta expresión establece una cota superior estricta $K(u,0) \le -\frac{1}{4a^2} < 0$, confirmando un comportamiento hiperbólico uniforme en la trayectoria del núcleo del Ovillo.

---

### 1.3 El Espacio de Hilbert de los Estados y Simetrías Cúntico-Isométricas

#### Definición 1.3.1 (Espacio de Hilbert $\mathcal{H}$).
Definimos el espacio de Hilbert funcional de los estados del Ovillo, denotado por $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$, como la clase de funciones medibles ponderadas $\psi: \mathcal{M} \to \mathbb{C}$ con norma de cuadrado integrable finita respecto a la medida riemanniana $d\mu_g$:

$$\mathcal{H} = \left\{ \psi: \mathcal{M} \to \mathbb{C} \ \middle|\ \|\psi\|_{\mathcal{H}}^2 = \langle \psi, \psi \rangle_{\mathcal{H}} < \infty \right\}$$

donde el producto escalar hermitiano intrínseco se define explícitamente mediante el producto de densidad:

$$\langle \phi, \psi \rangle_{\mathcal{H}} = \int_0^\infty \int_{-\infty}^\infty \phi(u,v) \overline{\psi(u,v)} \, d\mu_g = \frac{1}{2} \int_0^\infty \int_{-\infty}^\infty \phi(u,v) \overline{\psi(u,v)} \sqrt{4a^2(1+u^2) + v^2} \, dv \, du$$

#### Definición 1.3.2 (Involución de Reflexión y Operador de Paridad).
Sea $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ la involución isométrica transversal definida por $\mathcal{R}(u,v) = (u, -v)$. Asociado a esta isometría, definimos el operador de paridad $T_{\mathcal{R}}: \mathcal{H} \to \mathcal{H}$ que actúa sobre los estados por pullback:

$$(T_{\mathcal{R}} \psi)(u,v) = (\mathcal{R}^* \psi)(u,v) = \psi(u, -v)$$

#### Proposición 1.3.3 (Descomposición en Ortosubespacios de Paridad).
El operador $T_{\mathcal{R}}$ es autoadjunto y unitario en $\mathcal{H}$, verificando $T_{\mathcal{R}}^2 = I$. Como consecuencia, induciendo la descomposición en suma directa ortogonal espectral:

$$\mathcal{H} = \mathcal{H}^+ \oplus \mathcal{H}^-$$

donde los subespacios eigenespaciales pares ($\mathcal{H}^+$) e impares ($\mathcal{H}^-$) se definen por:

$$\mathcal{H}^\pm = \{ \psi \in \mathcal{H} \mid T_{\mathcal{R}} \psi = \pm \psi \} = \{ \psi \in \mathcal{H} \mid \psi(u, -v) = \pm \psi(u, v) \}$$

*Demostración.* Dado que $Q(u,-v) = 4a^2(1+u^2) + (-v)^2 = Q(u,v)$, la medida de volumen es invariante por la involución: $\mathcal{R}^* d\mu_g = d\mu_g$. Por lo tanto, para todo $\phi, \psi \in \mathcal{H}$:

$$\langle T_{\mathcal{R}} \phi, \psi \rangle_{\mathcal{H}} = \int_{\mathcal{M}} \phi(u,-v) \overline{\psi(u,v)} d\mu_g = \int_{\mathcal{M}} \phi(u,v') \overline{\psi(u,-v')} d\mu_g = \langle \phi, T_{\mathcal{R}} \psi \rangle_{\mathcal{H}}$$

haciendo la transformación de cambio de variable $v' = -v$. Por ende, los autovalores de $T_{\mathcal{R}}$ son $\lambda = \pm 1$, lo que garantiza el desdoblamiento del espacio en los subespacios ortogonales de paridad elemental $\mathcal{H}^+$ y $\mathcal{H}^-$. $\blacksquare$

---

### 1.4 Operador de Laplace-Beltrami e Isometría Unitario-Plana de Liouville

#### Teorema 1.4.1 (Forma Analítica Expandida del Laplaciano de Beltrami).
El operador de Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$ actuando sobre el dominio denso $C_c^\infty(\mathcal{M}) \subset \mathcal{H}$ admite la representación en coordenadas globales:

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.* La fórmula tensorial del operador Laplace-Beltrami actuando sobre una función escalar $f \in C^\infty(\mathcal{M})$ viene dada localmente por:

$$\Delta_g f = \frac{1}{\sqrt{\det(g)}} \partial_i \left( \sqrt{\det(g)} \, g^{ij} \partial_j f \right)$$

Sustituyendo el determinante $\sqrt{\det(g)} = \frac{\sqrt{Q}}{2}$ y los componentes diagonales del tensor inverso $g^{uu} = \frac{4}{Q}$ y $g^{vv} = 1$:

$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \partial_u \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \partial_u f \right) + \partial_v \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \partial_v f \right) \right]$$

Simplificando los factores constantes dentro de los corchetes:

$$\Delta_g f = \frac{4}{\sqrt{Q}} \partial_u \left( \frac{1}{\sqrt{Q}} \partial_u f \right) + \frac{1}{\sqrt{Q}} \partial_v \left( \sqrt{Q} \partial_v f \right)$$

Desarrollamos cada uno de los dos términos por separado aplicando la regla del producto para derivadas formales:

1. **Desarrollo del componente en $u$:**
   $$\partial_u \left( Q^{-1/2} \partial_u f \right) = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} + \left( \partial_u Q^{-1/2} \right) \frac{\partial f}{\partial u}$$
   Dado que $\partial_u Q(u,v) = \partial_u [4a^2(1+u^2) + v^2] = 8a^2 u$, calculamos la derivada del término potencia:
   $$\partial_u Q^{-1/2} = -\frac{1}{2} Q^{-3/2} \partial_u Q = -\frac{1}{2} Q^{-3/2} (8a^2 u) = -\frac{4a^2 u}{Q^{3/2}}$$
   Sustituyendo y multiplicando por el factor externo $\frac{4}{\sqrt{Q}}$:
   $$\frac{4}{\sqrt{Q}} \left[ \frac{1}{\sqrt{Q}} \frac{\partial^2 f}{\partial u^2} - \frac{4a^2 u}{Q^{3/2}} \frac{\partial f}{\partial u} \right] = \frac{4}{Q} \frac{\partial^2 f}{\partial u^2} - \frac{16a^2 u}{Q^2} \frac{\partial f}{\partial u}$$

2. **Desarrollo del componente en $v$:**
   $$\partial_v \left( Q^{1/2} \partial_v f \right) = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \left( \partial_v Q^{1/2} \right) \frac{\partial f}{\partial v}$$
   Calculando la derivada del radical respecto a $v$:
   $$\partial_v Q^{1/2} = \frac{1}{2} Q^{-1/2} \partial_v Q = \frac{1}{2} Q^{-1/2} (2v) = \frac{v}{\sqrt{Q}}$$
   Sustituyendo y multiplicando por el factor externo $\frac{1}{\sqrt{Q}}$:
   $$\frac{1}{\sqrt{Q}} \left[ \sqrt{Q} \frac{\partial^2 f}{\partial v^2} + \frac{v}{\sqrt{Q}} \frac{\partial f}{\partial v} \right] = \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q} \frac{\partial f}{\partial v}$$

Sumando ambas contribuciones parciales, obtenemos la expresión exacta del teorema:

$$\Delta_g f = \frac{4}{Q(u,v)} \frac{\partial^2 f}{\partial u^2} - \frac{16a^2 u}{Q(u,v)^2} \frac{\partial f}{\partial u} + \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial f}{\partial v}$$

La igualdad se cumple para cualquier $f \in C_c^\infty(\mathcal{M})$. $\blacksquare$

#### Definición 1.4.2 (Transformada Isométrica Única de Liouville).
Para trasladar la acción de $-\Delta_g$ a un espacio operacional Euclídeo de medida estándar de Lebesgue $L^2(\mathbb{R}_+ \times \mathbb{R}, du \, dv)$, introducimos el operador unitario de Liouville $U: L^2(\mathcal{M}, d\mu_g) \longrightarrow L^2(\mathbb{R}_+ \times \mathbb{R}, du \, dv)$ definido por la escala proyectiva de la densidad de volumen:

$$(U f)(u,v) = [\det(g)]^{1/4} f(u,v) = \left( \frac{Q(u,v)}{4} \right)^{1/4} f(u,v)$$

Su operador inverso $U^{-1}: L^2(\mathbb{R}_+ \times \mathbb{R}, du \, dv) \longrightarrow L^2(\mathcal{M}, d\mu_g)$ viene dado naturalmente por:

$$(U^{-1} \phi)(u,v) = \left( \frac{Q(u,v)}{4} \right)^{-1/4} \phi(u,v)$$

#### Teorema 1.4.3 (Hamiltoniano Formal Simétrico Transformado).
Bajo la isometría de Liouville $U$, el Hamiltoniano métrico $-\Delta_g$ sobre $\mathcal{H}$ es unitariamente equivalente al operador diferencial $\hat{H} = -U \Delta_g U^{-1}$ en el espacio Hilbert plano $L^2(\mathbb{R}_+ \times \mathbb{R}, du \, dv)$, el cual toma la forma operacional canónicamente simétrica:

$$\hat{H} = -\frac{\partial}{\partial u}\left( \frac{4}{Q(u,v)} \frac{\partial}{\partial u} \right) - \frac{\partial^2}{\partial v^2} + V_{\text{eff}}(u,v)$$

donde el potencial multiplicativo efectivo $V_{\text{eff}}(u,v)$ generado por la curvatura del espacio y la deformación de la medida se expresa formalmente como:

$$V_{\text{eff}}(u,v) = \frac{\Delta_g \left( Q(u,v)^{1/4} \right)}{Q(u,v)^{1/4}}$$

*Demostración.* Consideremos una función $\phi \in C_c^\infty(\mathbb{R}_+ \times \mathbb{R})$. Evaluamos la acción conjugada $U \Delta_g (U^{-1} \phi)$. Sea $\chi(u,v) = \left(\frac{Q(u,v)}{4}\right)^{1/4}$. Por construcción del espacio de Hilbert plano:

$$\langle U f, U g \rangle_{L^2(du dv)} = \int_{\mathbb{R}_+ \times \mathbb{R}} \chi f \cdot \overline{\chi g} \, du \, dv = \int_{\mathbb{R}_+ \times \mathbb{R}} f \bar{g}