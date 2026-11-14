# MANUSCRITO MAESTRO DEFINITIVO: MODELO GEOMÉTRICO DEL OVILLO DE MANASSERO, OPERADORES ESPECTRALES Y CONVERGENCIA RIGUROSA HACIA LA HIPÓTESIS DE RIEMANN

---

## CAPÍTULO I: FUNDAMENTOS GEOMÉTRICOS DE LA VARIEDAD DEL OVILLO

### 1.1 Estructura Métrica e Invariantes Intrínsecos

Definimos la variedad del Ovillo $\mathcal{M}$ como la variedad bidimensional diferenciable con frontera, dada por el semiplano generalizado $\mathcal{M} = \mathbb{R}_{\ge 0} \times \mathbb{R} = \{ (u,v) \in \mathbb{R}^2 \mid u \ge 0 \}$, cuya frontera diferencial es $\partial\mathcal{M} = \{0\} \times \mathbb{R}$.

#### Definición 1.1 (Función de Deformación a Escala y Tensor Métrico).
Sea $a = \frac{R_{\max} L}{2\pi} > 0$ una constante física-geométrica invariante. Definimos la función de deformación suave $Q: \mathcal{M} \to \mathbb{R}^+$ mediante:

$$Q(u,v) = 4a^2(1+u^2) + v^2$$

Dotamos a $\mathcal{M}$ del tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$, definido en coordenadas globales $(u,v)$ por:

$$g = \frac{Q(u,v)}{4} \, du \otimes du + dv \otimes dv$$

En notación matricial y de componentes covariantes y contravariantes, el tensor $g$ adopta la forma diagonal:

$$[g_{ij}] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

#### Proposición 1.1 (Elemento de Volumen de Riemann).
El determinante del tensor métrico es $\det(g) = \frac{Q(u,v)}{4}$. La 2-forma de volumen canónica $d\mu_g$ sobre $(\mathcal{M}, g)$ viene dada por:

$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

#### Proposición 1.2 (Símbolos de Christoffel).
La conexión de Levi-Civita $\nabla$ asociada a $(\mathcal{M}, g)$ admite los siguientes símbolos de Christoffel no nulos:

$$\Gamma_{uu}^u = \frac{4a^2 u}{Q(u,v)}, \quad \Gamma_{uu}^v = -\frac{v}{4}, \quad \Gamma_{uv}^u = \Gamma_{vu}^u = \frac{v}{Q(u,v)}$$

*Demostración.* Empleando la fórmula clásica $\Gamma_{ij}^k = \frac{1}{2} g^{kl} \left( \partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij} \right)$:
1. Para $\Gamma_{uu}^u$: $\frac{1}{2} g^{uu} \partial_u g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \frac{\partial}{\partial u}\left(\frac{Q}{4}\right) = \frac{1}{2Q} (8a^2 u) = \frac{4a^2 u}{Q}$.
2. Para $\Gamma_{uu}^v$: $-\frac{1}{2} g^{vv} \partial_v g_{uu} = -\frac{1}{2} (1) \frac{\partial}{\partial v}\left(\frac{Q}{4}\right) = -\frac{v}{4}$.
3. Para $\Gamma_{uv}^u$: $\frac{1}{2} g^{uu} \partial_v g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{2v}{4}\right) = \frac{v}{Q}$. $\blacksquare$

---

### 1.2 Geometría de Curvatura e Isometría de Reflexión

#### Teorema 1.1 (Curvatura Gaussiana Estrictamente Negativa).
La curvatura gaussiana $K(u,v)$ de la variedad Riemanniana $(\mathcal{M}, g)$ es estrictamente negativa en todo punto $(u,v) \in \mathcal{M}$ y está dada por la expresión analítica:

$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.* Para una métrica riemanniana diagonal $ds^2 = E(u,v)du^2 + G(u,v)dv^2$ con $E = \frac{Q}{4}$ y $G = 1$, aplicamos la fórmula de Gauss:

$$K = -\frac{1}{2\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left(\frac{\partial_v E}{\sqrt{EG}}\right) + \frac{\partial}{\partial u}\left(\frac{\partial_u G}{\sqrt{EG}}\right) \right]$$

Dado que $G = 1$, se tiene $\partial_u G = 0$. Evaluando las derivadas parciales de $E$:

$$\partial_v E = \frac{\partial}{\partial v}\left(\frac{Q}{4}\right) = \frac{v}{2}, \quad \sqrt{EG} = \frac{\sqrt{Q}}{2}$$

$$\frac{\partial_v E}{\sqrt{EG}} = \frac{v/2}{\sqrt{Q}/2} = \frac{v}{\sqrt{Q}}$$

Derivando con respecto a $v$:

$$\frac{\partial}{\partial v}\left(\frac{v}{\sqrt{Q}}\right) = \frac{\sqrt{Q} - v \frac{v}{\sqrt{Q}}}{Q} = \frac{Q - v^2}{Q^{3/2}} = \frac{4a^2(1+u^2)}{Q^{3/2}}$$

Sustituyendo este resultado en la expresión de la curvatura:

$$K(u,v) = -\frac{2}{\sqrt{Q}} \cdot \frac{4a^2(1+u^2)}{2 Q^{3/2}} = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$

Dado que $a > 0$ y $1+u^2 \ge 1$, el numerador satisface $4a^2(1+u^2) > 0$ y el denominador $Q(u,v)^2 > 0$, demostrando que $K(u,v) < 0$ globalmente sobre $\mathcal{M}$. $\blacksquare$

#### Teorema 1.2 (Isometría Discrete de Reflexión).
La transformación de reflexión transversal $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ definida por $\mathcal{R}(u,v) = (u, -v)$ es una isometría discreta e involutiva de $(\mathcal{M}, g)$. El subconjunto de puntos fijos de la involución es la geodésica central:

$$\text{Fix}(\mathcal{R}) = \{ (u,v) \in \mathcal{M} \mid v = 0 \} \cong \mathbb{R}_{\ge 0}$$

*Demostración.* Su pullback sobre las formas diferenciales da $\mathcal{R}^* du = du$ y $\mathcal{R}^* dv = -dv$. Evaluando la métrica transformada:

$$\mathcal{R}^* g = \frac{Q(u,-v)}{4} (du)^2 + (-dv)^2 = \frac{4a^2(1+u^2)+(-v)^2}{4} du^2 + dv^2 = g$$

Por lo tanto, $\mathcal{R}$ preserva el tensor métrico, constituyendo una isometría. $\blacksquare$

---

## CAPÍTULO II: EL OPERADOR LAPLACE-BELTRAMI Y LA TRANSFORMACIÓN DE LIOUVILLE

### 2.1 Expresión Operatorial del Laplaciano Métrico

#### Definición 2.1 (Operador Laplace-Beltrami).
El operador diferencial de Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$ actuando sobre el espacio de funciones suavemente diferenciables $C^\infty(\mathcal{M})$ se define intrínsecamente mediante:

$$\Delta_g f = \frac{1}{\sqrt{\det g}} \sum_{i,j} \frac{\partial}{\partial x^i} \left( \sqrt{\det g} \, g^{ij} \frac{\partial f}{\partial x^j} \right)$$

#### Teorema 2.1 (Forma Explícita de $\Delta_g$).
El operador Laplace-Beltrami sobre $(\mathcal{M}, g)$ en las coordenadas $(u,v)$ adopta la representación diferencial:

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.* Sustituyendo $\sqrt{\det g} = \frac{\sqrt{Q}}{2}$, $g^{uu} = \frac{4}{Q}$ y $g^{vv} = 1$ en la definición:

$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \frac{\partial f}{\partial v} \right) \right]$$

$$\Delta_g f = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( Q^{-1/2} \frac{\partial f}{\partial u} \right) + \frac{1}{\sqrt{Q}} \frac{\partial}{\partial v} \left( Q^{1/2} \frac{\partial f}{\partial v} \right)$$

Desarrollando las derivadas del producto:

$$\frac{\partial}{\partial u} \left( Q^{-1/2} \frac{\partial f}{\partial u} \right) = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{1}{2} Q^{-3/2} (8a^2 u) \frac{\partial f}{\partial u} = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{4a^2 u}{Q^{3/2}} \frac{\partial f}{\partial u}$$

$$\frac{\partial}{\partial v} \left( Q^{1/2} \frac{\partial f}{\partial v} \right) = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \frac{1}{2} Q^{-1/2} (2v) \frac{\partial f}{\partial v} = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q^{1/2}} \frac{\partial f}{\partial v}$$

Multiplicando por los factores $\frac{4}{\sqrt{Q}}$ y $\frac{1}{\sqrt{Q}}$ respectivamente y sumando ambos términos:

$$\Delta_g f = \frac{4}{Q} \frac{\partial^2 f}{\partial u^2} - \frac{16a^2 u}{Q^2} \frac{\partial f}{\partial u} + \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q} \frac{\partial f}{\partial v}$$

lo que completa la demostración. $\blacksquare$

---

### 2.2 Transformación Isométrica de Gauge y Hamiltoniano Plano Equivalente

#### Teorema 2.2 (Isomorfismo Unitario de Liouville).
Existe un isomorfismo unitario entre espacios de Hilbert $U: L^2(\mathcal{M}, d\mu_g) \to L^2(\mathcal{M}, du \, dv)$ definido operacionalmente por:

$$(U f)(u,v) = \left( \frac{Q(u,v)}{4} \right)^{1/4} f(u,v) = \frac{Q(u,v)^{1/4}}{\sqrt{2}} f(u,v)$$

Bajo la conjugación unitaria $U$, el hamiltoniano métrico $H_g = -\Delta_g$ en $L^2(\mathcal{M}, d\mu_g)$ es unitariamente equivalente al operador de Schrödinger con densidad métrica $\tilde{H} = U H_g U^{-1}$ actuando en el espacio de Hilbert plano $L^2(\mathcal{M}, du \, dv)$. La forma explícita de $\tilde{H}$ es:

$$\tilde{H} = - \frac{\partial}{\partial u} \left( \frac{4}{Q(u,v)} \frac{\partial}{\partial u} \right) - \frac{\partial^2}{\partial v^2} + V_{\text{eff}}(u,v)$$

donde el potencial cuántico efectivo $V_{\text{eff}}(u,v)$ está determinado rigurosamente por la geometría riemanniana según:

$$V_{\text{eff}}(u,v) = \frac{3 v^2 + 48 a^2 u^2}{4 Q(u,v)^2} - \frac{1 + 4a^2}{2 Q(u,v)}$$

*Demostración.* Sea $\rho(u,v) = \sqrt{\det g} = \frac{\sqrt{Q}}{2}$. Para toda función $f \in L^2(\mathcal{M}, d\mu_g)$, definimos $\psi = U f = \rho^{1/2} f$. La isometría se verifica mediante:

$$\langle f, h \rangle_{L^2(d\mu_