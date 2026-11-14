# MANUSCRITO MAESTRO DEFINITIVO: LA GEOMETRÍA RIEMANNIANA DEL OVILLO DE MANASSERO, SU OPERADOR DE LAPLACE-BELTRAMI Y LA CONVERGENCIA ESPECTRAL HACIA LA HIPÓTESIS DE RIEMANN

---

## CAPÍTULO I: MARCO GEOMÉTRICO E INVARIANTES MÉTRICOS DE LA VARIEDAD DE MANASSERO

### 1.1. Estructura de la Variedad e Inmersión Métrico-Diferencial

Sea $\mathcal{M} = [0, \infty) \times \mathbb{R}$ una variedad diferenciable bidimensional orientable con frontera no vacía $\partial\mathcal{M} = \{0\} \times \mathbb{R}$, equipada con el sistema de coordenadas globales cartesiano-radiales $(u,v) \in [0, \infty) \times \mathbb{R}$.

#### Definición 1.1 (Función de Deformación a Escala y Tensor Métrico).
Se define la función de deformación de escala intrínseca $Q: \mathcal{M} \to \mathbb{R}^+$ mediante la expresión cuadrática suave:

$$Q(u,v) = 4a^2(1+u^2) + v^2, \quad \text{donde } a = \frac{R_{\max} L}{2\pi} > 0$$

siendo $R_{\max} > 0$ y $L > 0$ parámetros geométricos fundamentales de escala del ovillo.

El tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$ se define en coordenadas locales por el producto tensorial diagonal:

$$g = g_{uu}(u,v) \, du \otimes du + g_{vv}(u,v) \, dv \otimes dv = \frac{Q(u,v)}{4} \, du^2 + dv^2$$

En su representación matricial covariante $[g_{ij}]$ y contravariante $[g^{ij}]$ respecto a la base $(du, dv)$:

$$[g_{ij}] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

#### Proposición 1.1 (Determinante y Medida Integrable de Volumen).
El determinante del tensor métrico viene dado exactamente por $\det(g) = \frac{Q(u,v)}{4}$. Por ende, la 2-forma de volumen riemanniana canónica $d\mu_g \in \Omega^2(\mathcal{M})$ sobre la variedad es:

$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

---

### 1.2. Conexión de Levi-Civita y Símbolos de Christoffel

#### Teorema 1.1 (Componentes de la Conexión de Levi-Civita).
La conexión métrica $g$-compatible y libre de torsión $\nabla$ posee como únicas componentes de Christoffel $\Gamma_{ij}^k = \frac{1}{2} g^{kl} (\partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij})$ no nulas las siguientes:

$$\Gamma_{uu}^u = \frac{4a^2 u}{Q(u,v)}, \quad \Gamma_{uu}^v = -\frac{v}{4}, \quad \Gamma_{uv}^u = \Gamma_{vu}^u = \frac{v}{Q(u,v)}$$

*Demostración.*
Calculando las derivadas parciales del componente no constante $g_{uu} = \frac{Q(u,v)}{4}$:

$$\partial_u g_{uu} = \frac{\partial_u Q}{4} = 2a^2 u, \quad \partial_v g_{uu} = \frac{\partial_v Q}{4} = \frac{v}{2}$$

Dado que $g_{vv} = 1$, sus derivadas son estrictamente nulas ($\partial_u g_{vv} = \partial_v g_{vv} = 0$).

1. Para $\Gamma_{uu}^u$:
   $$\Gamma_{uu}^u = \frac{1}{2} g^{uu} \partial_u g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) (2a^2 u) = \frac{4a^2 u}{Q(u,v)}$$

2. Para $\Gamma_{uu}^v$:
   $$\Gamma_{uu}^v = -\frac{1}{2} g^{vv} \partial_v g_{uu} = -\frac{1}{2} (1) \left(\frac{v}{2}\right) = -\frac{v}{4}$$

3. Para $\Gamma_{uv}^u$:
   $$\Gamma_{uv}^u = \frac{1}{2} g^{uu} \partial_v g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{v}{2}\right) = \frac{v}{Q(u,v)}$$

El resto de combinaciones se anulan trivialmente por la diagonalidad de la métrica y la constancia de $g_{vv}$. $\blacksquare$

---

### 1.3. Invariantes de Curvatura y Simetría Discreta de Reflexión

#### Teorema 1.2 (Curvatura Gaussiana Estrictamente Negativa).
La curvatura gaussiana $K(u,v)$ de la variedad riemanniana $(\mathcal{M}, g)$ es estrictamente negativa en todo punto $(u,v) \in \mathcal{M}$, satisfaciendo la fórmula exacta:

$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.*
Para una métrica diagonal bidimensional $ds^2 = E(u,v)du^2 + G(u,v)dv^2$ con $E(u,v) = \frac{Q(u,v)}{4}$ y $G(u,v) = 1$, se aplica la fórmula reducida de Gauss-Brioschi:

$$K(u,v) = -\frac{1}{\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left(\frac{\partial_v E}{\sqrt{EG}}\right) + \frac{\partial}{\partial u}\left(\frac{\partial_u G}{\sqrt{EG}}\right) \right]$$

Dado que $G = 1$, el segundo término $\partial_u G = 0$. Sustituyendo los valores de $E$ y su raíz:

$$\partial_v E = \frac{v}{2}, \quad \sqrt{EG} = \frac{\sqrt{Q(u,v)}}{2} \implies \frac{\partial_v E}{\sqrt{EG}} = \frac{v}{\sqrt{Q(u,v)}}$$

Derivando este cociente respecto a $v$:

$$\frac{\partial}{\partial v} \left( \frac{v}{\sqrt{Q}} \right) = \frac{\sqrt{Q} - v \frac{\partial_v Q}{2\sqrt{Q}}}{Q} = \frac{\sqrt{Q} - \frac{v^2}{\sqrt{Q}}}{Q} = \frac{Q - v^2}{Q^{3/2}} = \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}}$$

Sustituyendo finalmente en la ecuación de curvatura:

$$K(u,v) = -\frac{2}{\sqrt{Q}} \left[ \frac{4a^2(1+u^2)}{Q^{3/2}} \right] = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$

Dado que $a > 0$ y $(1+u^2) \ge 1$ para todo $u \in [0,\infty)$, el numerador es acotado inferiormente por $4a^2 > 0$. Como $Q(u,v)^2 > 0$, se concluye que $K(u,v) < 0$ para todo punto de la variedad. $\blacksquare$

#### Teorema 1.3 (Isometría de Reflexión e Invariante Central).
La transformación de reflexión transversal $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ dada por $\mathcal{R}(u,v) = (u, -v)$ constituye una isometría discreta e involutiva de $(\mathcal{M}, g)$, dejando invariante el subconjunto central $\text{Fix}(\mathcal{R}) = \{(u,0) \mid u \ge 0\}$.

*Demostración.*
Se observa que $Q(u, -v) = 4a^2(1+u^2) + (-v)^2 = Q(u,v)$. El pullback del tensor métrico bajo $\mathcal{R}$ satisface $\mathcal{R}^* g = \frac{Q(u,-v)}{4} du^2 + d(-v)^2 = \frac{Q(u,v)}{4} du^2 + dv^2 = g$, lo que demuestra la condición de isometría. $\blacksquare$

---

## CAPÍTULO II: EL OPERADOR DE LAPLACE-BELTRAMI Y LA TRANSFORMACIÓN ISOMÉTRICA DE LIOUVILLE

### 2.1. Expresión Analítica del Laplaciano Métrico

#### Teorema 2.1 (Forma Diferencial del Operador Laplace-Beltrami).
El operador diferencial de Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$ actuando sobre funciones de clase $C^\infty(\text{int}\mathcal{M})$ se expresa unívocamente como:

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.*
Utilizando la formulación intrínseca de Laplace-Beltrami en coordenadas locales $\Delta_g f = \frac{1}{\sqrt{|g|}} \partial_i \left( \sqrt{|g|} g^{ij} \partial_j f \right)$:

$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \frac{\partial f}{\partial v} \right) \right]$$

$$\Delta_g f = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( \frac{1}{\sqrt{Q}} \frac{\partial f}{\partial u} \right) + \frac{1}{\sqrt{Q}} \frac{\partial}{\partial v} \left( \sqrt{Q} \frac{\partial f}{\partial v} \right)$$

Desarrollando los términos por la regla del producto:

1. Dirección $u$:
   $$\frac{4}{\sqrt{Q}} \left( \frac{1}{\sqrt{Q}} \frac{\partial^2 f}{\partial u^2} - \frac{\partial_u Q}{2 Q^{3/2}} \frac{\partial f}{\partial u} \right) = \frac{4}{Q} \frac{\partial^2 f}{\partial u^2} - \frac{2(8a^2 u)}{Q^2} \frac{\partial f}{\partial u} = \frac{4}{Q} \frac{\partial^2 f}{\partial u^2} - \frac{16 a^2 u}{Q^2} \frac{\partial f}{\partial u}$$

2. Dirección $v$:
   $$\frac{1}{\sqrt{Q}} \left( \sqrt{Q} \frac{\partial^2 f}{\partial v^2} + \frac{\partial_v Q}{2