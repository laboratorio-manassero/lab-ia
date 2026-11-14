# MANUSCRITO MAESTRO DEFINITIVO: GEOMETRÍA RIEMANNIANA DEL OVILLO DE MANASSERO, ESTRUCTURA OPERATORIAL Y CONVERGENCIA ESPECTRAL A LA HIPÓTESIS DE RIEMANN

---

## CAPÍTULO I: FUNDAMENTOS GEOMÉTRICOS DE LA VARIEDAD DEL OVILLO

### 1.1 Definición de la Variedad e Inmersión Métrico-Espacial

Sea $\mathcal{M} = \mathbb{R}_{\ge 0} \times \mathbb{R} = \{(u,v) \in \mathbb{R}^2 \mid u \ge 0, v \in \mathbb{R}\}$ una variedad diferencial bidimensional suave, orientable, con frontera suave no vacía definida por $\partial\mathcal{M} = \{0\} \times \mathbb{R}$. Introducimos una constante física-geométrica fundamental $a > 0$, parametrizada por $a = \frac{R_{\max} L}{2\pi}$, donde $R_{\max}$ representa el radio máximo característico y $L$ la longitud de escala intrínseca de deformación.

#### Definición 1.1 (Función de Escala de Manassero).
Se define la función de deformación métrica de escala $Q: \mathcal{M} \to \mathbb{R}^+$ mediante la expresión cuadrática suave:

$$Q(u,v) = 4a^2(1+u^2) + v^2$$

Dado que $a > 0$ y $(u,v) \in [0,\infty) \times \mathbb{R}$, es inmediato que $Q(u,v) \ge 4a^2 > 0$ para todo $(u,v) \in \mathcal{M}$, de modo que $Q(u,v)$ es estrictamente positiva y suave en toda la variedad ($Q \in C^\infty(\mathcal{M})$).

#### Definición 1.2 (Tensor Métrico del Ovillo).
Dotamos a la variedad $\mathcal{M}$ del tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$, definido en las coordenadas globales $(u,v)$ por el elemento de línea diagonal:

$$ds^2 = g_{uu}(u,v) \, du^2 + g_{vv}(u,v) \, dv^2 = \frac{Q(u,v)}{4} \, du^2 + dv^2$$

En términos de componentes covariantes y contravariantes, los tensores métricos $[g_{ij}]$ y $[g^{ij}]$ adoptan las siguientes representaciones matriciales exactas:

$$[g_{ij}(u,v)] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}(u,v)] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

#### Proposición 1.3 (Elemento de Volumen de Riemann).
El determinante del tensor métrico $g$ en las coordenadas $(u,v)$ es:

$$\det(g) = g_{uu} g_{vv} - g_{uv}^2 = \frac{Q(u,v)}{4}$$

La 2-forma diferencial de volumen riemanniana canónica $d\mu_g$, absolutamente continua respecto a la medida de Lebesgue $du \wedge dv$, está dada por:

$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

---

### 1.2 Invariantes Geométricos: Geodesia y Símbolos de Christoffel

#### Teorema 1.4 (Símbolos de Christoffel de la Conexión de Levi-Civita).
Los símbolos de Christoffel de segunda especie $\Gamma_{ij}^k = \frac{1}{2} g^{kl} \left( \partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij} \right)$ asociados a la conexión de Levi-Civita $\nabla$ en $(\mathcal{M}, g)$ están representados unívocamente por las componentes no nulas:

$$\Gamma_{uu}^u = \frac{4a^2 u}{Q(u,v)}, \quad \Gamma_{uu}^v = -\frac{v}{4}, \quad \Gamma_{uv}^u = \Gamma_{vu}^u = \frac{v}{Q(u,v)}$$

*Demostración.*
Calculamos explícitamente las derivadas parciales de las componentes no nulas de la métrica $g_{uu} = \frac{Q(u,v)}{4}$ y $g_{vv} = 1$:

$$\partial_u g_{uu} = \frac{\partial_u Q}{4} = 2a^2 u, \quad \partial_v g_{uu} = \frac{\partial_v Q}{4} = \frac{v}{2}, \quad \partial_u g_{vv} = 0, \quad \partial_v g_{vv} = 0$$

Aplicando la fórmula del símbolo de Christoffel para métricas diagonales:
1. Para $k = u$:
   $$\Gamma_{uu}^u = \frac{1}{2} g^{uu} \partial_u g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) (2a^2 u) = \frac{4a^2 u}{Q(u,v)}$$
   $$\Gamma_{uv}^u = \Gamma_{vu}^u = \frac{1}{2} g^{uu} \partial_v g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{v}{2}\right) = \frac{v}{Q(u,v)}$$
   $$\Gamma_{vv}^u = \frac{1}{2} g^{uu} (-\partial_u g_{vv}) = 0$$
2. Para $k = v$:
   $$\Gamma_{uu}^v = \frac{1}{2} g^{vv} (-\partial_v g_{uu}) = \frac{1}{2} (1) \left(-\frac{v}{2}\right) = -\frac{v}{4}$$
   $$\Gamma_{uv}^v = \Gamma_{vu}^v = \frac{1}{2} g^{vv} (\partial_u g_{vv}) = 0$$
   $$\Gamma_{vv}^v = \frac{1}{2} g^{vv} (\partial_v g_{vv}) = 0$$

Queda demostrada la estructura de la conexión de Levi-Civita. $\blacksquare$

---

### 1.3 Curvatura Gaussiana y Geometría Hiperbólica Defectuosa

#### Teorema 1.5 (Estricta Negatividad de la Curvatura Gaussiana).
La curvatura gaussiana $K(u,v)$ de la variedad Riemanniana $(\mathcal{M}, g)$ es estrictamente negativa para todo punto $(u,v) \in \mathcal{M}$, dada formalmente por la expresión analítica:

$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.*
Para un tensor métrico diagonal de la forma $ds^2 = E(u,v) du^2 + G(u,v) dv^2$, la formulación de Gauss conduce a la simplificación:

$$K = -\frac{1}{2\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left(\frac{\partial_v E}{\sqrt{EG}}\right) + \frac{\partial}{\partial u}\left(\frac{\partial_u G}{\sqrt{EG}}\right) \right]$$

Sustituyendo $E(u,v) = \frac{Q(u,v)}{4}$ y $G(u,v) = 1$:

$$\sqrt{EG} = \frac{\sqrt{Q(u,v)}}{2}, \quad \partial_u G = 0, \quad \partial_v E = \frac{v}{2}$$

Por consiguiente, el cociente interior del primer término resulta ser:

$$\frac{\partial_v E}{\sqrt{EG}} = \frac{v/2}{\sqrt{Q}/2} = \frac{v}{\sqrt{Q(u,v)}}$$

Derivando parcialmente esta relación con respecto a la variable $v$:

$$\frac{\partial}{\partial v} \left( \frac{v}{\sqrt{Q}} \right) = \frac{\sqrt{Q} - v \cdot \frac{2v}{2\sqrt{Q}}}{Q} = \frac{Q - v^2}{Q^{3/2}} = \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}}$$

Sustituyendo este resultado intermedio en la fórmula de la curvatura $K$:

$$K(u,v) = -\frac{1}{\sqrt{Q(u,v)}} \left[ \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}} \right] = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$

Dado que $a > 0$ y $1+u^2 \ge 1$, el numerador satisface $4a^2(1+u^2) \ge 4a^2 > 0$, mientras que el denominador satisface $Q(u,v)^2 > 0$. En consecuencia, $K(u,v) < 0$ para todo $(u,v) \in \mathcal{M}$. $\blacksquare$

---

### 1.4 Simetrías Discretas e Invariancia Paralela

#### Teorema 1.6 (Isometría de Reflexión y Subespacio de Puntos Fijos).
Sea la aplicación de reflexión transversal $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ definida por $\mathcal{R}(u,v) = (u,-v)$. 
1. La aplicación $\mathcal{R}$ es una involución métrica isométrica suave en $(\mathcal{M}, g)$, es decir, $\mathcal{R}^* g = g$ y $\mathcal{R}^2 = \operatorname{Id}_{\mathcal{M}}$.
2. La curva central de puntos fijos de la involución, $\text{Fix}(\mathcal{R}) = \{(u,v) \in \mathcal{M} \mid \mathcal{R}(u,v) = (u,v)\} = \{(u,0) \in \mathcal{M}\}$, constituye una subvariedad unidimensional totalmente geodésica.

*Demostración.*
La matriz jacobiana del pullback por $\mathcal{R}$ en cualquier punto es $J_{\mathcal{R}} = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$. Calculando la métrica empujada por $\mathcal{R}$:

$$\mathcal{R}^* g = \frac{Q(u,-v)}{4} du \otimes du + (-dv) \otimes (-dv) = \frac{Q(u,v)}{4} du \otimes du + dv \otimes dv = g$$

pues $Q(u,-v) = 4a^2(1+u^2) + (-v)^2 = Q(u,v)$. Por tanto, $\mathcal{R}$ es una isometría. Como el subconjunto de puntos fijos es el lugar geométrico $v = 0$, la invariancia ante la involución isométrica fuerza a que la aceleración geodesica geodésica proyectada en la dirección normal sea nula, demostrando que $\{(u,0)\}$ es totalmente geodésica. $\blacksquare$

---

## CAPÍTULO II: ANÁLISIS OPERATORIAL Y EL OPERADOR LAPLACE-BELTRAMI

### 2.1 Formalización del Espacio de Hilbert $L^2(\mathcal{M}, d\mu_g)$

#### Definición 2.1 (Espacio de Hilbert Canónico).
Definimos el espacio de Hilbert complejo $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$ como el conjunto de clases de funciones medibles en el sentido de Lebesgue $f: \mathcal{M} \to \mathbb{C}$ integrables al cuadrado con respecto a la medida riemanniana $d\mu_g$. El producto interno en $\mathcal{H}$ está definido por:

$$\langle f, g \rangle_{\mathcal{H}} = \int_{\mathcal{M}} f(u,v) \overline{g(u,v)} \, d\mu_g = \frac{1}{2} \int_0^\infty du \int_{-\infty}^\infty dv \, f(u,v) \overline{g(u,v)} \sqrt{Q(u,v)}$$

con norma inducida $\|f\|_{\mathcal{H}} = \sqrt{\langle f, f \rangle_{\mathcal{H}}} < \infty$.

#### Teorema 2.2 (Descomposición Chiral en Subespacios de Paridad).
El operador de reflexión $T_{\mathcal{R}}: \mathcal{H} \to \mathcal{H}$ definido por $(T_{\mathcal{R}} f)(u,v) = f(u,-v)$ es un operador unitario y autoadjunto ($T_{\mathcal{R}}^* = T_{\mathcal{R}} = T_{\mathcal{R}}^{-1}$). El espacio $\mathcal{H}$ se descompone en la suma directa ortogonal de subespacios propios simétricos y antisimétricos:

$$\mathcal{H} = \mathcal{H}^+ \oplus \mathcal{H}^-$$

donde $\mathcal{H}^\pm = \{ f \in \mathcal{H} \mid T_{\mathcal{R}} f = \pm f \}$, caracterizados por los proyectores ortogonales mutuamente excluyentes $P_\pm = \frac{1}{2}(I \pm T_{\mathcal{R}})$.

---

### 2.2 Expresión Analítica del Laplaciano de Laplace-Beltrami

#### Teorema 2.3 (Forma Operatorial de Laplace-Beltrami).
El operador diferencial de Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$, cuya acción sobre funciones de prueba $f \in C_c^\infty(\operatorname{int}\mathcal{M})$ viene dada intrínsecamente por $\Delta_g f = \frac{1}{\sqrt{\det g}} \partial_i \left( \sqrt{\det g} \, g^{ij} \partial_j f \right)$, admite la expansión explícita:

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.*
Desarrollando la fórmula coordinada del laplaciano intrínseco con $\sqrt{\det g} = \frac{\sqrt{Q}}{2}$, $g^{uu} = \frac{4}{Q}$ y $g^{vv} = 1$:

$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \frac{\partial f}{\partial v} \right) \right]$$

$$\Delta_g f = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( \frac{1}{\sqrt{Q}} \frac{\partial f}{\partial u} \right) + \frac{1}{\sqrt{Q}} \frac{\partial}{\partial v} \left( \sqrt{Q} \frac{\partial f}{\partial v} \right)$$

Calculando la derivada parcial del término dependiente de $u$:

$$\frac{\partial}{\partial u} \left( \frac{1}{\sqrt{Q}} \frac{\partial f}{\partial u} \right) = \frac{1}{\sqrt{Q}} \frac{\partial^2 f}{\partial u^2} + \left( \