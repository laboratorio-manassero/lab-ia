# MANUSCRITO MAESTRO DEFINITIVO: MODELO GEOMÉTRICO DEL OVILLO DE MANASSERO, ESTRUCTURA OPERATORIAL Y CONVERGENCIA ESPECTRAL HACIA LA HIPÓTESIS DE RIEMANN

---

## CAPÍTULO I: FUNDAMENTOS GEOMÉTRICOS Y ESTRUCTURA MÉTRICA DE LA VARIEDAD DE MANASSERO $\mathcal{M}$

### 1.1 Definición y Tensor Métrico Intrínseco

#### Definición 1.1 (Variedad del Ovillo y Métrica de Inmersión).
Sea $\mathcal{M} = \mathbb{R}_{\ge 0} \times \mathbb{R}$ una variedad diferenciable bidimensional orientable con frontera suave $\partial\mathcal{M} = \{0\} \times \mathbb{R}$, dotada de un sistema de coordenadas globales $(u,v) \in [0, \infty) \times \mathbb{R}$. Se define la función de deformación a escala $Q: \mathcal{M} \to \mathbb{R}^+$ mediante:

$$Q(u,v) = 4a^2(1+u^2) + v^2, \quad \text{donde } a = \frac{R_{\max} L}{2\pi} > 0$$

El tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$ se define en el marco coordinado por la forma cuadrática diagonal:

$$g = g_{uu}(u,v) \, du \otimes du + g_{vv}(u,v) \, dv \otimes dv = \frac{Q(u,v)}{4} \, du^2 + dv^2$$

En representación matricial y de componentes covariantes y contravariantes:

$$[g_{ij}] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

#### Proposición 1.1 (Elemento de Volumen y Medida Canónica).
El determinante del tensor métrico es $\det(g) = \frac{Q(u,v)}{4}$. La 2-forma de volumen riemanniana canónica $d\mu_g \in \Omega^2(\mathcal{M})$ asociada a $g$ está dada por:

$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

---

### 1.2 Geometría Diferencial Intrínseca y Curvatura

#### Proposición 1.2 (Símbolos de Christoffel).
La conexión de Levi-Civita $\nabla$ inducida por $g$ posee los siguientes símbolos de Christoffel de segunda especie no nulos:

$$\Gamma_{uu}^u = \frac{1}{2} g^{uu} \partial_u g_{uu} = \frac{4a^2 u}{Q(u,v)}$$

$$\Gamma_{uu}^v = -\frac{1}{2} g^{vv} \partial_v g_{uu} = -\frac{v}{4}$$

$$\Gamma_{uv}^u = \Gamma_{vu}^u = \frac{1}{2} g^{uu} \partial_v g_{uu} = \frac{v}{Q(u,v)}$$

#### Teorema 1.1 (Curvatura Gaussiana Estrictamente Negativa).
La curvatura gaussiana $K(u,v)$ de la variedad riemanniana $(\mathcal{M}, g)$ es estrictamente negativa en todo punto $(u,v) \in \mathcal{M}$ y viene dada por la expresión cerrada:

$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.*
Para una métrica de la forma $ds^2 = E(u,v) du^2 + G(u,v) dv^2$ con $E(u,v) = \frac{Q(u,v)}{4}$ y $G(u,v) = 1$, aplicamos la fórmula reducida de Gauss-Brioschi:

$$K = -\frac{1}{2\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left(\frac{\partial_v E}{\sqrt{EG}}\right) + \frac{\partial}{\partial u}\left(\frac{\partial_u G}{\sqrt{EG}}\right) \right]$$

Dado que $G = 1$, se tiene $\partial_u G = 0$. Evaluando los términos no nulos:

$$\partial_v E = \frac{\partial}{\partial v}\left(\frac{Q(u,v)}{4}\right) = \frac{v}{2}, \quad \sqrt{EG} = \frac{\sqrt{Q(u,v)}}{2}$$

$$\frac{\partial_v E}{\sqrt{EG}} = \frac{v/2}{\sqrt{Q}/2} = \frac{v}{\sqrt{Q(u,v)}}$$

Derivando con respecto a $v$:

$$\frac{\partial}{\partial v}\left(\frac{v}{\sqrt{Q}}\right) = \frac{\sqrt{Q} - v \cdot \frac{2v}{2\sqrt{Q}}}{Q} = \frac{Q - v^2}{Q^{3/2}} = \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}}$$

Sustituyendo este resultado en la fórmula de la curvatura $K$:

$$K(u,v) = -\frac{1}{\sqrt{Q}} \left[ \frac{4a^2(1+u^2)}{Q^{3/2}} \right] = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$

Como $a > 0$ y $(1+u^2) \ge 1$ para $u \ge 0$, el numerador satisface $4a^2(1+u^2) > 0$. Al ser el denominador estrictamente positivo, se concluye $K(u,v) < 0$ para todo $(u,v) \in \mathcal{M}$. $\blacksquare$

---

### 1.3 Simetrías Discretas e Invariancia Métrico-Espectral

#### Teorema 1.2 (Isometría de Reflexión).
La aplicación de reflexión transversal $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ definida por $\mathcal{R}(u,v) = (u, -v)$ constituye una isometría de la variedad $(\mathcal{M}, g)$. El conjunto de puntos fijos de dicha isometría es el eje invariante de referencia $\text{Fix}(\mathcal{R}) = \{(u,v) \in \mathcal{M} : v = 0\}$.

*Demostración.*
La matriz jacobiana de $\mathcal{R}$ es $J_\mathcal{R} = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$. El pull-back de la métrica satisface:

$$\mathcal{R}^* g = \frac{Q(u, -v)}{4} du^2 + (-dv)^2 = \frac{4a^2(1+u^2) + (-v)^2}{4} du^2 + dv^2 = g$$

Por lo tanto, $\mathcal{R}$ preserva el tensor métrico en todo punto. $\blacksquare$

---

## CAPÍTULO II: FORMULACIÓN EN EL ESPACIO DE HILBERT Y DESCOMPOSICIÓN QUIRAL

### 2.1 Estructura del Espacio de Hilbert $L^2(\mathcal{M}, d\mu_g)$

#### Definición 2.1 (Espacio de Hilbert Canónico).
Se define el espacio de Hilbert complejo $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$ como el espacio de clases de funciones medibles $f: \mathcal{M} \to \mathbb{C}$ integrables al cuadrado con respecto a la medida riemanniana $d\mu_g$, dotado del producto escalar intrínseco:

$$\langle f, g \rangle_{\mathcal{H}} = \int_{\mathcal{M}} f(u,v) \overline{g(u,v)} \, d\mu_g = \frac{1}{2} \int_0^\infty du \int_{-\infty}^\infty dv \, f(u,v) \overline{g(u,v)} \sqrt{Q(u,v)}$$

---

### 2.2 Operador de Involución Paridad y Subespacios Ortogonales

#### Definición 2.2 (Operador de Paridad).
Sea $\mathcal{R}$ la isometría de reflexión. Definimos el operador lineal de involución $T_{\mathcal{R}}: \mathcal{H} \to \mathcal{H}$ mediante la acción:

$$(T_{\mathcal{R}} f)(u,v) = (f \circ \mathcal{R})(u,v) = f(u,-v)$$

#### Teorema 2.1 (Descomposición Quiral Espectral).
El operador $T_{\mathcal{R}}$ es un operador unitario y autoadjunto en $\mathcal{H}$ ($T_{\mathcal{R}}^* = T_{\mathcal{R}}$ y $T_{\mathcal{R}}^2 = I$). En consecuencia, el espacio de Hilbert admite una descomposición ortogonal invariante en suma directa de subespacios de paridad (quirales):

$$\mathcal{H} = \mathcal{H}^+ \oplus \mathcal{H}^-$$

donde los subespacios propios vienen dados por:

$$\mathcal{H}^\pm = \{ f \in \mathcal{H} \mid T_{\mathcal{R}} f = \pm f \}$$

Los proyectores ortogonales sobre dichos subespacios vienen dados por $P_\pm = \frac{1}{2}(I \pm T_{\mathcal{R}})$.

---

## CAPÍTULO III: EL OPERADOR LAPLACE-BELTRAMI Y EL ISOMORFISMO DE GAUGE-LIOUVILLE

### 3.1 Expresión Analítica del Laplaciano Riemanniano

#### Teorema 3.1 (Forma Coordenada de $\Delta_g$).
El operador Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$ actuando sobre el dominio diferencial $C_c^\infty(\operatorname{int}\mathcal{M})$ adopta la expresión analítica explícita:

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.*
Aplicando la definición tensorial intrínseca $\Delta_g f = \frac{1}{\sqrt{\det g}} \partial_i \left( \sqrt{\det g} \, g^{ij} \partial_j f \right)$:

$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \frac{\partial f}{\partial v} \right) \right]$$

$$\Delta_g f = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( \frac{1}{\sqrt{Q}} \frac{\partial f}{\partial