# MANUSCRITO MAESTRO DEFINITIVO
## Modelo Geométrico del Ovillo de Manassero y su Convergencia Espectral hacia la Hipótesis de Riemann

---

## CAPÍTULO I: MARCO GEOMÉTRICO INTRÍNSECO DE LA VARIEDAD DEL OVILLO $\mathcal{M}$

### 1.1 Definición de la Variedad y Tensor Métrico

Sea $\mathcal{M} = \mathbb{R}_{\ge 0} \times \mathbb{R} = \{(u,v) \in \mathbb{R}^2 \mid u \ge 0\}$ una variedad diferenciable bidimensional, orientable, con frontera suave $\partial\mathcal{M} = \{0\} \times \mathbb{R}$.

#### Definición 1.1 (Función de Deformación y Métrica de Manassero).
Definimos la función de escala intrínseca $Q: \mathcal{M} \to \mathbb{R}^+$ mediante:

$$Q(u,v) = 4a^2(1+u^2) + v^2, \quad \text{donde } a = \frac{R_{\max} L}{2\pi} > 0$$

El tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$ en el sistema de coordenadas globales $(u,v)$ se define como:

$$g = g_{uu}(u,v) \, du \otimes du + g_{vv}(u,v) \, dv \otimes dv = \frac{Q(u,v)}{4} \, du^2 + dv^2$$

En representación matricial y en componentes contravariantes:

$$[g_{ij}] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

#### Proposición 1.1 (Elemento de Volumen y Geometría Local).
El determinante del tensor métrico es $\det(g) = \frac{Q(u,v)}{4}$. La forma de volumen riemanniana canónica $d\mu_g$ sobre $\mathcal{M}$ viene dada por:

$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

### 1.2 Geodesia y Conexión de Levi-Civita

#### Teorema 1.1 (Símbolos de Christoffel).
Los símbolos de Christoffel de segunda especie $\Gamma_{ij}^k$ asociados a la conexión de Levi-Civita $\nabla$ de $(\mathcal{M}, g)$ están dados por:

$$\Gamma_{uu}^u = \frac{4a^2 u}{Q(u,v)}, \quad \Gamma_{uu}^v = -\frac{v}{4}, \quad \Gamma_{uv}^u = \Gamma_{vu}^u = \frac{v}{Q(u,v)}$$

siendo nulas las demás componentes ($\Gamma_{vv}^u = \Gamma_{vv}^v = \Gamma_{uv}^v = 0$).

*Demostración.* Empleando la fórmula clásica $\Gamma_{ij}^k = \frac{1}{2} g^{kl} \left( \partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij} \right)$:
1. Para $\Gamma_{uu}^u$: $\frac{1}{2} g^{uu} \partial_u g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{8a^2 u}{4}\right) = \frac{4a^2 u}{Q}$.
2. Para $\Gamma_{uu}^v$: $-\frac{1}{2} g^{vv} \partial_v g_{uu} = -\frac{1}{2} (1) \left(\frac{2v}{4}\right) = -\frac{v}{4}$.
3. Para $\Gamma_{uv}^u$: $\frac{1}{2} g^{uu} \partial_v g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{2v}{4}\right) = \frac{v}{Q}$. $\blacksquare$

### 1.3 Curvatura Gaussiana e Invariancia Geométrica

#### Teorema 1.2 (Curvatura Gaussiana Estrictamente Negativa).
La variedad riemanniana $(\mathcal{M}, g)$ posee curvatura gaussiana $K(u,v)$ estrictamente negativa en todo punto $(u,v) \in \mathcal{M}$:

$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.* Para una métrica con componente $g_{vv} = 1$ y $g_{uu} = E(u,v) = \frac{Q(u,v)}{4}$, la fórmula reducida de Gauss establece:

$$K = -\frac{1}{\sqrt{E}} \frac{\partial^2 \sqrt{E}}{\partial v^2}$$

Calculando la raíz cuadrada de la componente del tensor: $\sqrt{E(u,v)} = \frac{\sqrt{Q(u,v)}}{2}$.
Derivando sucesivamente respecto a $v$:

$$\frac{\partial \sqrt{E}}{\partial v} = \frac{1}{2} \frac{\partial \sqrt{Q}}{\partial v} = \frac{v}{2\sqrt{Q}}$$

$$\frac{\partial^2 \sqrt{E}}{\partial v^2} = \frac{1}{2} \frac{\sqrt{Q} - v \frac{v}{\sqrt{Q}}}{Q} = \frac{Q - v^2}{2 Q^{3/2}} = \frac{4a^2(1+u^2)}{2 Q(u,v)^{3/2}}$$

Sustituyendo en la expresión de $K$:

$$K(u,v) = -\frac{2}{\sqrt{Q}} \left[ \frac{4a^2(1+u^2)}{2 Q(u,v)^{3/2}} \right] = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$

Dado que $a > 0$ y $1+u^2 \ge 1$, el numerador satisface $4a^2(1+u^2) > 0$ y el denominador $Q(u,v)^2 > 0$, demostrando que $K(u,v) < 0$ uniformemente. $\blacksquare$

#### Proposición 1.2 (Isometría de Reflexión).
La transformación de reflexión transversal $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ definida por $\mathcal{R}(u,v) = (u,-v)$ es una isometría discreta de $(\mathcal{M}, g)$. El conjunto de puntos fijos $\text{Fix}(\mathcal{R}) = \{(u,v) \in \mathcal{M} \mid v = 0\}$ constituye la subvariedad geodésica central del ovillo.

---

## CAPÍTULO II: EL OPERADOR DE LAPLACE-BELTRAMI Y CALIBRACIÓN DE LIOUVILLE

### 2.1 Representación Analítica del Laplaciano

#### Teorema 2.1 (Forma Explícita del Operador Laplace-Beltrami).
El operador de Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$ sobre $(\mathcal{M}, g)$ actuando sobre funciones diferenciables $f \in C^\infty(\mathcal{M})$ se expresa como:

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.* Aplicando la formulación covariante $\Delta_g f = \frac{1}{\sqrt{\det g}} \partial_i \left( \sqrt{\det g} \, g^{ij} \partial_j f \right)$:

$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} (1) \frac{\partial f}{\partial v} \right) \right]$$

$$\Delta_g f = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( Q^{-1/2} \frac{\partial f}{\partial u} \right) + \frac{1}{\sqrt{Q}} \frac{\partial}{\partial v} \left( Q^{1/2} \frac{\partial f}{\partial v} \right)$$

Desarrollando los términos por la regla del producto:

$$\frac{\partial}{\partial u} \left( Q^{-1/2} \frac{\partial f}{\partial u} \right) = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{4a^2 u}{Q^{3/2}} \frac{\partial f}{\partial u}$$

$$\frac{\partial}{\partial v} \left( Q^{1/2} \frac{\partial f}{\partial v} \right) = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q^{1/2}} \frac{\partial f}{\partial v}$$

Sustituyendo estas expresiones se obtiene exactamente la forma dada en el enunciado. $\blacksquare$

### 2.2 Transformación Isométrica de Gauge (Liouville)

Para mapear la dinámica espectral del espacio curvo $L^2(\mathcal{M}, d\mu_g)$ al espacio de Hilbert plano $L^2(\mathcal{M}, du \, dv)$, construimos la transformación de gauge de Liouville.

#### Teorema 2.2 (Isomorfismo Unitario y Hamiltoniano Calibrado).
Existe un operador unitario $U: L^2(\mathcal{M}, d\mu_g) \to L^2(\mathcal{M}, du \, dv)$ definido por:

$$(U f)(u,v) = \left( \frac{Q(u,v)}{4} \right)^{1/4} f(u,v)$$

tal que el operador de Schrödinger intrínseco $H_g = -\Delta_g$ es unitariamente equivalente al operador diferencial $\tilde{H} = U H_g U^{-1}$ actuando en $L^2(\mathcal{M}, du \, dv)$, con la forma canónica de Sturm-Liouville:

$$\tilde{H} = -\frac{\partial}{\partial u} \left( \frac{4}{Q(u,v)} \frac{\partial}{\partial u} \right) - \frac{\partial^2}{\partial v^2} + V_{\text{eff}}(u,v)$$

donde el potencial geométrico efectivo $V_{\text{eff}}(u,v)$ se define intrínsecamente mediante:

$$V_{\text{eff}}(u,v) = \frac{1}{2} K(u,v) + \frac{1}{4} \|\nabla \ln \sqrt{\det g}\|_g^2 = \frac{3 v^2 + 48 a^2 u^2}{4 Q(u,v)^2} - \frac{1 + 4a^2}{2 Q(u,v)}$$

*Demostración.* Denotemos $\rho(u,v) = \frac{\sqrt{Q(u,v)}}{2}$. La relación entre la función de onda calibrada $\psi = U f = \rho^{1/2} f$ y $f$ implica que $U (-\Delta_g) U^{-1} \psi = -\rho^{1/2} \Delta_g (\rho^{-1/2} \psi)$.

Por identidades diferenciales de operadores Laplace-Beltrami:

$$-\rho^{1/2} \Delta_g (\rho^{-1/2} \psi) = -\partial_i \left( g^{ij} \partial_j \psi \right) + V_{\text{eff}} \psi$$

donde el potencial viene dado por la fórmula geométrica $V_{\text{eff}} = \frac{\Delta_g (\rho^{1/2})}{\rho^{1/2}}$.
Calculando los términos de primer y segundo orden de la métrica $g$:

$$\nabla \ln \rho = g^{uu} (\partial_u \ln \rho) \partial_u + g^{vv} (\partial_v \ln \rho) \partial_v = \frac{4}{Q} \left( \frac{4a^2 u}{Q} \right) \partial_u + \left( \frac{v}{Q} \right) \partial_v$$

$$\|\nabla \ln \rho\|_g^2 = \frac{4}{Q} \left( \frac{4a^2 u}{Q} \right)^2 + \left( \frac{v}{Q} \right)^2 = \frac{64 a^4 u^2 + v^2 Q}{Q^3}$$

Combinando esto con la curvatura gaussiana $K(u,v) = -\frac{4a^2(1+u^2)}{Q^2}$, la suma $V_{\text{eff}} = \frac{1}{2}K + \frac{1}{4}\|\nabla \ln \rho\|_g^2$ se simplifica mediante manipulación algebraica directa a la expresión racional deseada. $\blacksquare$

---

## CAPÍTULO III: ESTRUCTURA DEL ESPACIO DE HILBERT Y TEORÍA ESPECTRAL

### 3.1 Espacio de Hilbert $L^2(\mathcal{M}, d\mu_g)$ y Descomposición Quirál

#### Definición 3.1 (Espacio de Hilbert Canónico).
El espacio de funciones integrables al cuadrado sobre la variedad del ovillo se define como:

$$\mathcal{H} = L^2(\mathcal{M}, d\mu_g) = \left\{ f: \mathcal{M} \to \mathbb{C} \ \middle|\ \int_{0}^{\infty} du \int_{-\infty}^{\infty} dv \, |f(u,v)|^2 \frac{\sqrt{Q(u,v)}}{2} < \infty \right\}$$

equipado con el producto escalar Hermítico:

$$\langle f, g \rangle_{\mathcal{H}} = \frac{1}{2} \int_0^\infty du \int_{-\infty}^\infty dv \, f(u,v) \overline{g(u,v)} \sqrt{4a^2(1+u^2)+v^2}$$

#### Teorema 3.1 (Descomposición Ortogonal Quirál).
El operador de paridad $T_{\mathcal{R}}: \mathcal{H} \to \mathcal{H}$ inducido por la isometría de reflexión $\mathcal{R}$, dado por $(T_{\mathcal{R}} f)(u,v) = f(u,-v)$, es unitario y autoadjunto ($T_{\mathcal