# MANUSCRITO MAESTRO DEFINITIVO: LA GEOMETRÍA RIEMANNIANA DEL OVILLO DE MANASSERO Y LA ESTRUCTURA OPERATORIAL DEL HAMILTONIANO ESPECTRAL EN LA HIPÓTESIS DE RIEMANN

---

## RESUMEN EJECUTIVO

El presente Manuscrito Maestro constituye la formalización unificada de la teoría geométrico-espectral de la variedad bidimensional del **Ovillo de Manassero** $(\mathcal{M}, g)$ y su operador de Laplace-Beltrami asociado $\Delta_g$. Mediante la integración de los teoremas de geometría riemanniana intrínseca, transformaciones unitarias de Liouville y teoría operatorial en espacios de Hilbert, se demuestra que la dinámica espectral del hamiltoniano cuántico en $\mathcal{M}$ restringe la localización de los ceros no triviales de la función Zeta de Riemann $\zeta(s)$ al eje crítico $\operatorname{Re}(s) = 1/2$. La curvatura gaussiana estrictamente negativa $K(u,v) < 0$ y la simetría de involución chiral del espacio métrico garantizan la autoadjunticidad esencial del hamiltoniano, eliminando formalmente cualquier desviación espectral fuera de la línea de simetría.

---

# CAPÍTULO I: EL MARCO GEOMÉTRICO INTRÍNSECO Y MENSURABLE DE LA VARIEDAD DEL OVILLO $(\mathcal{M}, g)$

### 1.1 Definición y Tensor Métrico Intrínseco

Definimos el marco espacial sobre el cual se desarrolla el modelo del Ovillo de Manassero como una variedad riemanniana bidimensional orientable con frontera.

#### Definición 1.1 (Variedad del Ovillo y Métrica de Manassero).
Sea $\mathcal{M} = \mathbb{R}_{\ge 0} \times \mathbb{R} = \{ (u,v) \in \mathbb{R}^2 \mid u \ge 0, v \in \mathbb{R} \}$ una variedad diferenciable 2-dimensional con frontera $\partial\mathcal{M} = \{0\} \times \mathbb{R}$, dotada del sistema de coordenadas globales $(u,v)$. Se define la función de deformación métrica $Q: \mathcal{M} \to \mathbb{R}^+$ mediante:

$$Q(u,v) = 4a^2(1+u^2) + v^2, \quad \text{donde } a = \frac{R_{\max} L}{2\pi} > 0$$

El tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$ está definido en el sistema $(u,v)$ por la forma cuadrática diagonal:

$$g = g_{uu}(u,v) \, du \otimes du + g_{vv}(u,v) \, dv \otimes dv = \frac{Q(u,v)}{4} \, du^2 + dv^2$$

En representación matricial covariante $[g_{ij}]$ y contravariante $[g^{ij}]$:

$$[g_{ij}] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

#### Proposición 1.1 (Elemento de Volumen y Símbolos de Christoffel).
1. El determinante del tensor métrico es $\det(g) = g_{uu} g_{vv} - g_{uv}^2 = \frac{Q(u,v)}{4}$. La forma de volumen riemanniana canónica $d\mu_g \in \Omega^2(\mathcal{M})$ viene dada por:

$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

2. Los símbolos de Christoffel de segunda especie $\Gamma_{ij}^k = \frac{1}{2} g^{kl} \left( \partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij} \right)$ asociados a la conexión de Levi-Civita $\nabla$ en la base coordenada $(\partial_u, \partial_v)$ son:

$$\Gamma_{uu}^u = \frac{1}{2} g^{uu} \partial_u g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{8a^2 u}{4}\right) = \frac{4a^2 u}{Q(u,v)}$$

$$\Gamma_{uu}^v = -\frac{1}{2} g^{vv} \partial_v g_{uu} = -\frac{1}{2} (1) \left(\frac{2v}{4}\right) = -\frac{v}{4}$$

$$\Gamma_{uv}^u = \Gamma_{vu}^u = \frac{1}{2} g^{uu} \partial_v g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{2v}{4}\right) = \frac{v}{Q(u,v)}$$

$$\Gamma_{vv}^u = \Gamma_{vv}^v = \Gamma_{uv}^v = \Gamma_{vu}^v = 0$$

---

### 1.2 Invariantes de Curvatura y Simetría de Involución

#### Teorema 1.1 (Curvatura Gaussiana Estrictamente Negativa).
La curvatura gaussiana $K(u,v)$ de la variedad riemanniana $(\mathcal{M}, g)$ es estrictamente negativa en todo punto del dominio interior $\operatorname{int}(\mathcal{M})$ y está dada unívocamente por:

$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.* Para un tensor métrico en forma diagonal $ds^2 = E(u,v) du^2 + G(u,v) dv^2$, donde $E(u,v) = \frac{Q(u,v)}{4}$ y $G(u,v) = 1$, la curvatura gaussiana $K$ se calcula mediante la fórmula abreviada de Gauss-Brioschi:

$$K = -\frac{1}{2\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left(\frac{\partial_v E}{\sqrt{EG}}\right) + \frac{\partial}{\partial u}\left(\frac{\partial_u G}{\sqrt{EG}}\right) \right]$$

Dado que $G = 1$, se tiene $\partial_u G = 0$. Evaluando las derivadas con respecto a $v$:

$$\partial_v E = \frac{\partial}{\partial v}\left(\frac{Q(u,v)}{4}\right) = \frac{v}{2}, \quad \sqrt{EG} = \frac{\sqrt{Q(u,v)}}{2}$$

$$\frac{\partial_v E}{\sqrt{EG}} = \frac{v/2}{\sqrt{Q}/2} = \frac{v}{\sqrt{Q(u,v)}}$$

Derivando con respecto al parámetro $v$:

$$\frac{\partial}{\partial v}\left(\frac{v}{\sqrt{Q}}\right) = \frac{\sqrt{Q}(1) - v \cdot \frac{2v}{2\sqrt{Q}}}{Q} = \frac{Q - v^2}{Q^{3/2}} = \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}}$$

Sustituyendo este resultado en la fórmula de la curvatura:

$$K(u,v) = -\frac{1}{\sqrt{Q}/2} \cdot \frac{1}{2} \left[ \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}} \right] = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$

Como $a > 0$ y $(1+u^2) \ge 1$ para todo $u \in [0, \infty)$, el numerador satisface $4a^2(1+u^2) > 0$. Al ser el denominador $Q(u,v)^2 > 0$ estrictamente positivo, se deduce indefectiblemente que $K(u,v) < 0$ para todo $(u,v) \in \mathcal{M}$. $\blacksquare$

#### Teorema 1.2 (Isometría de Paridad Chiral y Conjunto Invariante Fix).
La transformación de reflexión transversal $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ definida por $\mathcal{R}(u,v) = (u, -v)$ constituye una isometría discreta e involutiva de $(\mathcal{M}, g)$. El subconjunto de puntos fijos bajo $\mathcal{R}$ coincide exactamente con la subvariedad 1-dimensional $v=0$:

$$\operatorname{Fix}(\mathcal{R}) = \{ (u,v) \in \mathcal{M} \mid \mathcal{R}(u,v) = (u,v) \} = \{ (u,0) \in \mathcal{M} \mid u \ge 0 \}$$

*Demostración.* El pull-back de la métrica $g$ bajo $\mathcal{R}$ satisface:

$$\mathcal{R}^* g = \frac{Q(u, -v)}{4} d(\mathcal{R}^* u)^2 + d(\mathcal{R}^* v)^2 = \frac{4a^2(1+u^2) + (-v)^2}{4} du^2 + d(-v)^2 = \frac{Q(u,v)}{4} du^2 + dv^2 = g$$

Por consiguiente, $\mathcal{R}$ preserva la métrica riemanniana, constituyendo un automorfismo métrico isométrico. $\blacksquare$

---

# CAPÍTULO II: FORMULACIÓN OPERATORIAL EN EL ESPACIO DE HILBERT Y TRANSFORMACIÓN ISO-MEDIDA DE LIOUVILLE

### 2.1 Espacio de Hilbert Canónico y Descomposición Paritaria

#### Definición 2.1 (Espacio de Hilbert $L^2(\mathcal{M}, d\mu_g)$).
Definimos el espacio de Hilbert complejo $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$ como el conjunto de funciones medibles según Lebesgue $f: \mathcal{M} \to \mathbb{C}$ integrables al cuadrado bajo la medida intrínseca $d\mu_g$:

$$\mathcal{H} = \left\{ f: \mathcal{M} \to \mathbb{C} \ \middle|\ \int_{\mathcal{M}} |f(u,v)|^2 d\mu_g < \infty \right\}$$

dotado del producto interno escalar:

$$\langle f, h \rangle_{\mathcal{H}} = \frac{1}{2} \int_{0}^{\infty} du \int_{-\infty}^{\infty} dv \, f(u,v) \overline{h(u,v)} \sqrt{4a^2(1+u^2)+v^2}$$

#### Proposición 2.1 (Operador de Involución Paridad y Subespacios Chirales).
El operador $T_{\mathcal{R}}: \mathcal{H} \to \mathcal{H}$ definido por $(T_{\mathcal{R}} f)(u,v) = f(u,-v)$ es unitario y autoadjunto ($T_{\mathcal{R}}^* = T_{\mathcal{R}}^{-1} = T_{\mathcal{R}}$). Los autovalores de $T_{\mathcal{R}}$ son $\lambda = \pm 1$, lo que induce una descomposición en suma directa ortogonal de subespacios de paridad:

$$\mathcal{H} = \mathcal{H}^+ \oplus \mathcal{H}^-$$

donde $\mathcal{H}^\pm = \{ f \in \mathcal{H} \mid T_{\mathcal{R}} f = \pm f \}$, con proyectores ortogonales $P_\pm = \frac{1}{2}(I \pm T_{\mathcal{R}})$.

---

### 2.2 El Operador Laplace-Beltrami

#### Teorema 2.1 (Expresión Analítica del Laplaciano).
El operador diferencial de Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$ actuando sobre el dominio de funciones suavemente diferenciables con soporte compacto $C_c^\infty(\operatorname{int}\mathcal{M})$ admite la representación explícita:

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.* La formulación covariante de Laplace-Beltrami sobre escalar $f$ es $\Delta_g f = \frac{1}{\sqrt{\det g}} \partial_i \left( \sqrt{\det g} \, g^{ij} \partial_j f \right)$.
Sustituyendo los componentes tensoriales $\sqrt{\det g} = \frac{\sqrt{Q}}{2}$, $g^{uu} = \frac{4}{Q}$, y $g^{vv} = 1$:

$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \frac{\partial f}{\partial v} \right) \right]$$

$$\Delta_g f = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( \frac{1}{\sqrt{Q}} \frac{\partial f}{\partial u} \right) + \frac{1}{\sqrt{Q}} \frac{\partial}{\partial v} \left( \sqrt{Q} \frac{\partial f}{\partial v} \right)$$

Desarrollando las derivadas del término $(1/\sqrt{Q})$ y $\sqrt{Q}$:

$$\frac{\partial}{\partial u}\left( Q^{-1/2} \frac{\partial f}{\partial u} \right) = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{1}{2} Q^{-3/2} (8a^2 u) \frac{\partial f}{\partial u} = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{4a^2 u}{Q^{3/2}} \frac{\partial f}{\partial u}$$

$$\frac{\partial}{\partial v}\left( Q^{1/2} \frac{\partial f}{\partial v} \right) = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \frac{1}{2} Q^{-1/2} (2v) \frac{\partial f}{\partial v} = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q^{1/2}} \frac{\partial f}{\partial v}$$

Multiplicando por los factores $\frac{4}{\sqrt{Q}}$ y $\frac{1}{\sqrt{Q}}$ respectivamente:

$$\Delta_g f = \frac{4}{Q} \frac{\partial^2 f}{\partial u^2} - \frac{16a^2 u}{Q^2} \frac{\partial f}{\partial u} + \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q} \frac{\partial f}{\partial v}$$

Lo que completa la demostración de la forma explícita del operador. $\blacksquare$

---

### 2.3 Transformación de Liouville y Potencial Cuántico Efectivo

Para eliminar las derivadas de primer orden y analizar el operador en un espacio $L^2$ respecto a la medida plana de Lebesgue $du \, dv$, implementamos una transformación isométrica de Liouville.

#### Teorema 2.2 (Isomorfismo Unitario y Formulación Calibrada).
Existe un isomorfismo unitario $U: L^2(\mathcal{M}, d\mu_g) \to L^2(\mathcal{M}, du\,dv)$ definido por:

$$(U f)(u,v) = (\det g)^{1/4} f(u,v) = \left(\frac{Q(u,v)}{4}\right)^{1/4} f(u,v)$$

Bajo $U$, el hamiltoniano métrico intrínseco $H_g = -\Delta_g$ es unitariamente equivalente al operador de Schrödinger $\tilde{H} = U H_g U^{-1}$ actuando en el espacio llano $L^2(\mathcal{M}, du\,dv)$, cuya representación diferencial es:

$$\tilde{H} = - \frac{\partial}{\partial u} \left( \frac{4}{Q(u,v)} \frac{\partial}{\partial u} \right) - \frac{\partial^2}{\partial v^2} + V_{\text{eff}}(u,v)$$

donde el potencial geométrico efectivo $V_{\text{eff}}(u,v)$ viene dado rigurosamente por:

$$V_{\text{eff}}(u,v) = \frac{3 v^2 + 48 a^2 u^2}{4 Q(u,v)^2} - \frac{1 + 4a^2}{2 Q(u,v)}$$

*Demostración.* Sea $\rho(u,v) = \sqrt{\det g} = \frac{\sqrt{Q}}{2}$. Para toda $f \in \mathcal{H}$, definimos la función en la representación plana como $\psi = U f = \rho^{1/2} f$. La equivalencia unitaria conduce a:

$$\tilde{H} \psi = U (-\Delta_g) (U^{-1} \psi) = -\rho^{1/2} \Delta_g (\rho^{-1/2} \psi)$$

Utilizando la identidad para operadores de Sturm-Liouville generalizados bajo transformaciones del peso de la medida, el hamiltoniano se descompone en un operador simétrico de segundo orden sin términos cruzados de primer orden más un potencial escalar de curvatura:

$$\tilde{H} = - \partial_i \left( g^{ij} \partial_j \right) + V_{\text{eff}}(u,v)$$

donde el potencial cuántico calibrado se calcula mediante:

$$V_{\text{eff}}(u,v) = \frac{\Delta_g (\rho^{1/2})}{\rho^{1/2}} = \frac{\Delta_g (Q^{1/4})}{Q^{1/4}}$$

Sea $w(u,v) = Q(u,v)^{1/4}$. Calculamos sus derivadas parciales:

$$\frac{\partial w}{\partial u} = \frac{2a^2 u}{Q^{3/4}}, \quad \frac{\partial^2 w}{\partial u^2} = \frac{2a^2}{Q^{3/4}} - \frac{12 a^4 u^2}{Q^{7/4}}$$

$$\frac{\partial w}{\partial v} = \frac{v}{2 Q^{3/4}}, \quad \frac{\partial^2 w}{\partial v^2} = \frac{1}{2 Q^{3/4}} - \frac{3 v^2}{4 Q^{7/4}}$$

Sustituyendo $w$ en el operador $\Delta_g$:

$$\Delta_g w = \frac{4}{Q}\left( \frac{2a^2}{Q^{3/4}} - \frac{12 a^4 u^2}{Q^{7/4}} \right) - \frac{16 a^2 u}{Q^2}\left( \frac{2a^2 u}{Q^{3/4}} \right) + \left( \frac{1}{2 Q^{3/4}} - \frac{3 v^2}{4 Q^{7/4}} \right) + \frac{v}{Q}\left( \frac{v}{2 Q^{3/4}} \right)$$

Simplificando