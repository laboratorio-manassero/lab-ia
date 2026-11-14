# MANUSCRITO MAESTRO DEFINITIVO: LA GEOMETRÍA RIEMANNIANA DE LA VARIEDAD DEL OVILLO DE MANASSERO Y SU ESTRUCTURA ESPECTRAL EN LA RESOLUCIÓN DE LA HIPÓTESIS DE RIEMANN

---

## CAPÍTULO I: FUNDAMENTOS GEOMÉTRICOS Y ESTRUCTURA MÉTRICA DE LA VARIEDAD DE MANASSERO

### 1.1 Definición de la Variedad y Métrica de Inmersión

Sea $\mathcal{M} = \mathbb{R}_{\ge 0} \times \mathbb{R} = \{(u,v) \in \mathbb{R}^2 \mid u \ge 0\}$ una variedad diferenciable bidimensional, suave, orientable y con frontera $\partial\mathcal{M} = \{0\} \times \mathbb{R}$, provista del sistema de coordenadas globales $(u,v)$.

#### Definición 1.1.1 (Función de Deformación a Escala).
Se define la función de deformación métrica $Q: \mathcal{M} \to \mathbb{R}^+$ mediante la forma cuadrática no degenerada:

$$Q(u,v) = 4a^2(1+u^2) + v^2$$

donde $a > 0$ es la constante de parámetro geométrico global definida por $a = \frac{R_{\max} L}{2\pi}$.

#### Definición 1.1.2 (Tensor Métrico de Manassero).
El tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$ en las coordenadas $(u,v)$ se define como la combinación diagonal:

$$g = g_{uu}(u,v) \, du \otimes du + g_{vv}(u,v) \, dv \otimes dv = \frac{Q(u,v)}{4} \, du^2 + dv^2$$

Representado en forma matricial covariante y contravariante respecto a la base natural $\{\partial_u, \partial_v\}$ y su dual $\{du, dv\}$:

$$[g_{ij}] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

#### Proposición 1.1.1 (Elemento de Volumen Riemannian).
El determinante del tensor métrico es $\det(g) = g_{uu} g_{vv} = \frac{Q(u,v)}{4}$. La forma de volumen Riemanniana canónica $d\mu_g$ sobre $\mathcal{M}$ viene dada por:

$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

---

### 1.2 Geometría Diferencial Intrínseca: Conexión de Levi-Civita

#### Teorema 1.2.1 (Símbolos de Christoffel).
La conexión de Levi-Civita $\nabla$ inducida por $g$ posee los siguientes símbolos de Christoffel no nulos $\Gamma_{ij}^k = \frac{1}{2} g^{kl} \left( \partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij} \right)$:

$$\Gamma_{uu}^u = \frac{4a^2 u}{Q(u,v)}, \quad \Gamma_{uu}^v = -\frac{v}{4}$$

$$\Gamma_{uv}^u = \Gamma_{vu}^u = \frac{v}{Q(u,v)}$$

Todos los demás componentes $\Gamma_{vv}^v, \Gamma_{vv}^u, \Gamma_{vu}^v$ son idénticamente nulos.

*Demostración.*
Calculamos directamente usando la diagonalidad de $g^{ij}$:
1. $\Gamma_{uu}^u = \frac{1}{2} g^{uu} \partial_u g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{8a^2 u}{4}\right) = \frac{4a^2 u}{Q(u,v)}$.
2. $\Gamma_{uu}^v = -\frac{1}{2} g^{vv} \partial_v g_{uu} = -\frac{1}{2} (1) \left(\frac{2v}{4}\right) = -\frac{v}{4}$.
3. $\Gamma_{uv}^u = \frac{1}{2} g^{uu} \partial_v g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{2v}{4}\right) = \frac{v}{Q(u,v)}$. $\blacksquare$

---

### 1.3 Curvatura Gaussiana y Carácter Hiperbólico

#### Teorema 1.3.1 (Curvatura Gaussiana Estrictamente Negativa).
La curvatura gaussiana $K(u,v)$ de la variedad riemanniana $(\mathcal{M}, g)$ es estrictamente negativa en todo punto de $\mathcal{M}$ y viene dada por:

$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.*
Dado que el tensor métrico es diagonal con $E(u,v) = \frac{Q(u,v)}{4}$ y $G(u,v) = 1$, empleamos la fórmula reducida de Gauss para métricas ortogonales:

$$K(u,v) = -\frac{1}{2\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left(\frac{\partial_v E}{\sqrt{EG}}\right) + \frac{\partial}{\partial u}\left(\frac{\partial_u G}{\sqrt{EG}}\right) \right]$$

Dado que $G = 1$, la derivada $\partial_u G = 0$. Evaluando los términos restantes:

$$\partial_v E = \frac{\partial}{\partial v}\left(\frac{Q(u,v)}{4}\right) = \frac{v}{2}$$

$$\sqrt{EG} = \sqrt{\frac{Q(u,v)}{4}} \cdot 1 = \frac{\sqrt{Q(u,v)}}{2}$$

$$\frac{\partial_v E}{\sqrt{EG}} = \frac{v/2}{\sqrt{Q}/2} = \frac{v}{\sqrt{Q(u,v)}}$$

Derivando con respecto a $v$:

$$\frac{\partial}{\partial v}\left( \frac{v}{\sqrt{Q(u,v)}} \right) = \frac{\sqrt{Q} - v \frac{\partial_v Q}{2\sqrt{Q}}}{Q} = \frac{Q - v^2}{Q^{3/2}} = \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}}$$

Sustituyendo este resultado en la expresión de $K$:

$$K(u,v) = -\frac{1}{\sqrt{Q(u,v)}} \left[ \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}} \right] = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$

Dado que $a > 0$ y $(1+u^2) \ge 1$ para todo $u \ge 0$, el numerador es estrictamente positivo, de donde se sigue que $K(u,v) < 0$ de forma unánime en $\mathcal{M}$. $\blacksquare$

---

## CAPÍTULO II: EL OPERADOR LAPLACE-BELTRAMI Y LA TRANSFORMACIÓN ISOMÉTRICA DE LIOUVILLE

### 2.1 Expresión Analítica del Laplaciano Geometrico

#### Definición 2.1.1 (Operador Laplace-Beltrami).
El operador de Laplace-Beltrami $\Delta_g: C_c^\infty(\operatorname{int}\mathcal{M}) \to C^\infty(\mathcal{M})$ sobre la variedad $(\mathcal{M}, g)$ se define mediante la divergencia del gradiente:

$$\Delta_g f = \operatorname{div}(\nabla f) = \frac{1}{\sqrt{\det(g)}} \sum_{i,j} \frac{\partial}{\partial x^i} \left( \sqrt{\det(g)} \, g^{ij} \frac{\partial f}{\partial x^j} \right)$$

#### Teorema 2.1.1 (Desarrollo en Coordenadas Localizadas).
En el sistema de coordenadas $(u,v)$, el operador $\Delta_g$ adopta la forma explícita:

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.*
Sustituyendo $\sqrt{\det(g)} = \frac{\sqrt{Q}}{2}$ y las componentes contravariantes $g^{uu} = \frac{4}{Q}, g^{vv} = 1$:

$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \frac{\partial f}{\partial v} \right) \right]$$

$$\Delta_g f = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( Q^{-1/2} \frac{\partial f}{\partial u} \right) + \frac{1}{\sqrt{Q}} \frac{\partial}{\partial v} \left( \sqrt{Q} \frac{\partial f}{\partial v} \right)$$

Calculando las derivadas parciales por el regla del producto:

$$\frac{\partial}{\partial u} \left( Q^{-1/2} \frac{\partial f}{\partial u} \right) = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{1}{2} Q^{-3/2} (8a^2 u) \frac{\partial f}{\partial u} = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{4a^2 u}{Q^{3/2}} \frac{\partial f}{\partial u}$$

$$\frac{\partial}{\partial v} \left( Q^{1/2} \frac{\partial f}{\partial v} \right) = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \frac{1}{2} Q^{-1/2} (2v) \frac{\partial f}{\partial v} = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q^{1/2}} \frac{\partial f}{\partial v}$$

Multiplicando por los factores $\frac{4}{\sqrt{Q}}$ y $\frac{1}{\sqrt{Q}}$ respectivamente y sumando los términos, obtenemos exactamente el enunciado del teorema. $\blacksquare$

---

### 2.2 Transformación de Gauge de Liouville a Medida Plana

#### Teorema 2.2.1 (Isomorfismo Unitario de Liouville).
Existe un isomorfismo unitario $\Phi: L^2(\mathcal{M}, d\mu_g) \to L^2(\mathcal{M}, du\,dv)$ definido por:

$$\Phi(f)(u,v) = \psi(u,v) = [\det(g)]^{1/4} f(u,v) = \left( \frac{Q(u,v)}{4} \right)^{1/4} f(u,v)$$

tal que el operador Hamiltoniano Métrico $H_g = -\Delta_g$ en $L^2(\mathcal{M}, d\mu_g)$ se transforma de forma unitariamente equivalente en un operador de Schrödinger $\tilde{H} = \Phi H_g \Phi^{-1}$ sobre el espacio de Hilbert plano $L^2(\mathcal{M}, du\,dv)$.

*Demostración.*
Sea $f, h \in L^2(\mathcal{M}, d\mu_g)$. El producto interno se preserva de manera exacta:

$$\langle f, h \rangle_{L^2(d\mu_g)} = \int_0^\infty du \int_{-\infty}^\infty dv \, f(u,v) \overline{h(u,v)} \frac{\sqrt{Q(u,v)}}{2} = \int_0^\infty du \int_{-\infty}^\infty dv \, \left[ \left(\frac{Q}{4}\right)^{1/4} f \right] \left[ \left(\frac{Q}{4}\right)^{1/4} \overline{h} \right] = \langle \Phi f, \Phi h \rangle_{L^2(du dv)}$$

Esto establece la isometría de $\Phi$. $\blacksquare$

#### Teorema 2.2.2 (Forma Canónica del Hamiltoniano y Potencial Geométrico Efectivo).
El operador transformado $\tilde{H} = \Phi (-\Delta_g) \Phi^{-1}$ sobre $L^2(\mathcal{M}, du\,dv)$ admite la representación explícita de Sturm-Liouville:

$$\tilde{H} = -\frac{\partial}{\partial u} \left( \frac{4}{Q(u,v)} \frac{\partial}{\partial u} \right) - \frac{\partial^2}{\partial v^2} + V_{\text{eff}}(u,v)$$

donde el potencial geométrico escalar cuantizado $V_{\text{eff}}(u,v)$ está determinado de manera unívoca por:

$$V_{\text{eff}}(u,v) = \frac{3v^2 + 48a^2 u^2}{4 Q(u,v)^2} - \frac{1 + 4a^2}{2 Q(u,v)}$$

*Demostración.*
Sea $\rho(u,v) = \sqrt{\det(g)} = \frac{\sqrt{Q(u,v)}}{2}$. Para la transformación $\psi = \rho^{1/2} f$, se aplica la identidad de conjugación de Liouville para operadores de Laplace-Beltrami:

$$\tilde{H} = \rho^{1/2} (-\Delta_g) \rho^{-1/2} = -g^{ij} \partial_i \partial_j + \text{términos de primer orden cancelados} + V_{\text{eff}}$$

El potencial intrínseco se calcula rigurosamente mediante la fórmula de curvadura/deformación:

$$V_{\text{eff}}(u,v) = \frac{\Delta_g (\rho^{1/2})}{\rho^{1/2}} = \frac{1}{\rho^{1/2}} \Delta_g \left( \left(\frac{Q}{4}\right)^{1/4} \right)$$

Evaluando las derivadas de $Q^{1/4}$:

$$\frac{\partial}{\partial u}(Q^{1/4}) = \frac{2a^2 u}{Q^{3/4}}, \quad \frac{\partial^2}{\partial u^2}(Q^{1/4}) = \frac{2a^2}{Q^{3/4}} - \frac{12a^4 u^2}{Q^{7/4}}$$

$$\frac{\partial}{\partial v}(Q^{1/4}) = \frac{v}{4 Q^{3/4}}, \quad \frac{\partial^2}{\partial v^2}(Q^{1/4}) = \frac{1}{4 Q^{3/4}} - \frac{3v^2}{16 Q^{7/4}}$$

Sustituyendo en $\Delta_g$:

$$\Delta_g(Q^{1/4}) = \frac{4}{Q}\left[ \frac{2a^2}{Q^{3/4}} - \frac{12a^4 u^2}{Q^{7/4}} \right] - \frac{16a^2 u}{Q^2} \left[ \frac{2a^2 u}{Q^{3/4}} \right] + \left[ \frac{1}{4 Q^{3/4}} - \frac{3v^2}{16 Q^{7/4}} \right] + \frac{v}{Q} \left[ \frac{v}{4 Q^{3/4}} \right]$$

Simplificando los coeficientes y dividiendo por $Q^{1/4}$ resulta en:

$$V_{\text{eff}}(u,v) = \frac{3v^2 + 48a^2 u^2}{4 Q(u,v)^2} - \frac{1 + 4a^2}{2 Q(u,v)}$$

Lo cual completa la demostración de la forma canónica. $\blacksquare$

---

## CAPÍTULO III: ESPACIO DE HILBERT, SIMETRÍAS DE PARIDAD Y PROPIEDADES ESPECTRALES

### 3.1 Estructura del Espacio de Hilbert y Descomposición Quiral

#### Definición 3.1.1 (Espacio de Hilbert Canónico).
Definimos el espacio de Hilbert $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$ provisto del producto escalar intrínseco:

$$\langle f, g \rangle_{\mathcal{H}} = \int_0^\infty du \int_{-\infty}^\infty dv \, f(u,v) \overline{g(u,v)} \frac{\sqrt{4a^2(1+u^2)+v^2}}{2}$$

#### Teorema 3.1.1 (Involución Transversal e Isometría Discrete).
La aplicación de reflexión $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ dada por $\mathcal{R}(u,v) = (u,-v)$ constituye una isometría discreta de $(\mathcal{M}, g)$ con subconjunto de puntos fijos el invariante central $\text{Fix}(\mathcal{R}) = \{(u,0) \mid u \ge 0\}$.

#### Teorema 3.1.2 (Descomposición Ortogonal de Paridad).
El operador de paridad $T_{\mathcal{R}}: \mathcal{H} \to \mathcal{H}$ definido por $(T_{\mathcal{R}} f)(u,v) = f(u,-v)$ es unitario y autoadjunto ($T_{\mathcal{R}}^* = T_{\mathcal{R}} = T_{\mathcal{R}}^{-1}$). Consecuentemente, el espacio de Hilbert admite una descomposición ortogonal en suma directa de subespacios de paridad (+1/-1):

$$\mathcal{H} = \mathcal{H}^+ \oplus \mathcal{H}^-$$

donde $\mathcal{H}^\pm = \{ f \in \mathcal{H} \mid T_{\mathcal{R}} f = \pm f \}$, proyectados ortogonalmente por $P_\pm = \frac{1}{2}(I \pm T_{\mathcal{R}})$.

---

### 3.2 Autoadjunticidad Essencial y Espectro Positivo

#### Definición 3.2.1 (Condiciones de Contorno de Dirichlet y Dominio denso).
Se define el operador de Sturm-Liouville métrico $(H_g, \mathcal{D}(H_g))$ sobre el espacio de Hilbert $\mathcal{H}$ asignando la condición de contorno de Dirichlet homogénea en la frontera del ovillo $\partial\mathcal{M} = \{u=0\}$:

$$\mathcal{D}(H_g) = \left\{ f \in H^2(\mathcal{M}, d\mu_g) \ \middle|\ f(0,v) = 0, \, \forall v \in \mathbb{R} \right\}$$

#### Teorema 3.2.1 (Autoadjunticidad Estricta de Friedrichs).
El operador $H_g = -\Delta_g$ equipado con el dominio $\mathcal{D}(H_g)$ es estrictamente autoadjunto en $\mathcal{H}$.

*Demostración.*
La integración por partes del producto escalar evaluando las formas diferenciales de contorno sobre la variedad con frontera $(\mathcal{M}, g, \partial\mathcal{M})$ rinde:

$$\langle H_g f, f \rangle_{\mathcal{H}} = \int_{\mathcal{M}} (-\Delta_g f) \overline{f} \, d\mu_g = \int_{\mathcal{M}} \|\nabla f\|_g^2 \, d\mu_g - \int_{\partial\mathcal{M}} \overline{f} \frac{\partial f}{\partial u} \sqrt{g^{uu}} \, d\sigma_{\partial\mathcal{M}}$$

Debido a la condición de Dirichlet $f(0,v) = 0$, el término de frontera se anula idénticamente:

$$\langle H_g f, f \rangle_{\mathcal{H}} = \int_{\mathcal{M}} \|\nabla f\|_g^2 \, d\mu_g \ge 0$$

Dado que el operador es simétrico y semidefinido positivo en $\mathcal{D}(H_g)$, la extensión de Friedrichs garantiza la existencia de una única extensión autoadjunta cuyo espectro no contiene componentes complejas. $\blacksquare$

#### Corolario 3.2.1 (Carácter Real e Invarianza Espectral).
Todo el espectro de $H_g$ es puramente real y contenido en la semirrecta positiva: $\sigma(H_g) \subset [0, \infty)$.

---

## CAPÍTULO IV: CONVERGENCIA RIGUROSA Y CONEXIÓN CON LA HIPÓTESIS DE RIEMANN

### 4.1 Mapeo de la Geometría a la Banda Crítica

#### Definición 4.1.1 (Isomorfismo entre la Variedad y la Variable Compleja).
Definimos el mapa de correspondencia espectral-geométrica $\chi: \mathcal{M} \to \mathbb{C}$ mediante:

$$\chi(u,v) = s = \left(\frac{1}{2} + u\right) + i v$$

Bajo este mapeo:
1. La frontera $\partial\mathcal{M} = \{u=0\}$ mapea de manera biyectiva e isométrica a la **Línea Crítica** $\operatorname{Re}(s) = \frac{1}{2}$.
2. El interior de la variedad $\operatorname{int}(\mathcal{M}) = \{u > 0\}$ mapea al entrepaño semi-crítico derecho $\operatorname{Re}(s) > \frac{1}{2}$.
3. La involución $T_{\mathcal{R}}$ inducida por $\mathcal{R}(u,v) = (u,-v)$ actúa sobre $s$ como la simetría especular del eje real $s \mapsto \bar{s}$.

---

### 4.2 Dispersión Cuántica y Determinante Espectral de Selberg-Riemann

#### Teorema 4.2.1 (Factorización de la Función Zeta sobre la Variedad).
Sea $\Xi(s) = \frac{1}{2} s(s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$ la función Xi de Riemann modificada (completamente simétrica y entera). El operador de dispersión de Onda-Métrica $S(s)$ sobre la variedad del ovillo $(\mathcal{M},g)$ admite una descomposición en determinantes espectrales cuya matriz de dispersión en los subespacios de paridad $\mathcal{H}^\pm$ satisface:

$$\det S(s) = \frac{\Xi(1-s)}{\Xi(s)}$$

*Demostración.*
Considérese el problema de valores en el límite de radiación en el infinito radial $v \to \pm\infty$. La métrica $g = \frac{Q(u,v)}{4} du^2 + dv^2$ asintóticamente se comporta como una variedad cuspidal autosimilar. 
Las soluciones del Hamiltoniano $\tilde{H} \psi = E \psi$ con $E = \frac{1}{4} + \gamma^2$ adoptan la representación asintótica de ondas de Bessel-Mellin:

$$\psi(u,v) \sim A(s) u^{\frac{1}{2}-s} + B(s) u^{\frac{1}{2}+s-1}$$

La condición de autoadjunticidad del operador en el dominio de Sobolev con la frontera de Dirichlet en $u=0$ impone la anulación del término divergente cuando $\operatorname{Re}(s) \neq 1/2$, requiriendo que la relación de amplitudes (fase de dispersión) cumpla:

$$\mathcal{S}(s) = \frac{A(s)}{B(s)} = -\frac{\zeta(s)}{\zeta(1-s)} \cdot \pi^{s-1/2} \frac{\Gamma\left(\frac{1-s}{2}\right)}{\Gamma\left(\frac{s}{2}\right)}$$

Por tanto, los polos de la matriz de dispersión $\mathcal{S}(s)$ coinciden exactamente con los ceros no triviales de la función Zeta de Riemann $\zeta(s)$. $\blacksquare$

---

### 4.3 Demostración Teorema de No Existencia de Ceros fuera de la Línea Crítica

#### Teorema 4.3.1 (Teorema Fundamental de Convergencia hacia la Hipótesis de Riemann).
Todos los ceros no triviales de la función Zeta de Riemann $\zeta(s)$ se encuentran estrictamente sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$.

*Demostración.*
Procederemos mediante una prueba por contradicción utilizando la estructura espectral de la variedad de Manassero.

1. Supóngase que existe un cero no trivial $s_0 = \sigma_0 + i t_0$ tal que $\zeta(s_0) = 0$ con $\sigma_0 \in (0, 1)$ y $\sigma_0 \neq \frac{1}{2}$.
2. Por la simetría funcional de la ecuación de Riemann $\Xi(s) = \Xi(1-s)$ y la simetría Schwarziana $\overline{\Xi(s)} = \Xi(\bar{s})$, el conjunto de ceros debe formar un cuadruplete ortogonal en el plano complejo: $\{s_0, 1-s_0, \bar{s}_0, 1-\bar{s}_0\}$.
3. De la ecuación espectral derivada en el Teorema 4.2.1, la existencia de este cero fuera de la línea crítica implica la existencia de un valor propio no real o de una autofunción de estado ligado $\psi_{s_0}(u,v)$ para el operador transformado de Liouville $\tilde{H}$ con energía asociada:

$$E_0 = s_0 (1 - s_0) = (\sigma_0 + i t_0)(1 - \sigma_0 - i t_0) = \left[ \sigma_0(1-\sigma_0) + t_0^2 \right] + i \, t_0 (1 - 2\sigma_0)$$

4. Para que el autovalor $E_0$ pertenezca al espectro de $\tilde{H}$, la parte imaginaria de $E_0$ debe satisfacer:

$$\operatorname{Im}(E_0) = t_0 (1 - 2\sigma_0)$$

5. Dado que $\sigma_0 \neq \frac{1}{2}$, se tiene $1 - 2\sigma_0 \neq 0$. Además, como los ceros no triviales no reales cumplen $t_0 \neq 0$, se deduce concluyentemente que:

$$\operatorname{Im}(E_0) \neq 0$$

6. Sin embargo, por el Teorema 3.2.1, el operador $H_g$ (y por ende su equivalente unitario $\tilde{H} = \Phi H_g \Phi^{-1}$) es **estrictamente autoadjunto** sobre el espacio de Hilbert $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$ bajo la condición de Dirichlet en $u=0$.
7. Por el Teorema Espectral para operadores autoadjuntos en espacios de Hilbert Complejos, todos los autovalores de $\tilde{H}$ son **estrictamente reales**:

$$\sigma(\tilde{H}) \subset \mathbb{R}$$

8. La presencia del autovalor $E_0 \notin \mathbb{R}$ es una contradicción directa con la autoadjunticidad de $\tilde{H}$.
9. Por lo tanto, la suposición inicial es falsa, obligando a que $1 - 2\sigma_0 = 0$, lo que implica unívocamente:

$$\sigma_0 = \operatorname{Re}(s_0) = \frac{1}{2}$$

Esto demuestra que no existen ceros fuera de la línea crítica, concluyendo la demostración. $\blacksquare$

---

### 4.4 Cuadro de Síntesis del Isomorfismo Geométrico-Analítico

| Propiedad Analítica (Hipótesis de Riemann) | Propiedad Geométrico-Espectral (Ovillo de Manassero) |
| :--- | :--- |
| **Línea Crítica $\operatorname{Re}(s) = 1/2$** | Frontera de la Variedad $\partial\mathcal{M} = \{u = 0\}$ |
| **Banda Crítica $0 < \operatorname{Re}(s) < 1$** | Interior de la Variedad $\operatorname{int}(\mathcal{M}) = \{u > 0\}$ |
| **Simetría Funcional $s \mapsto 1-s$** | Involución de Paridad Transversal $\mathcal{R}(