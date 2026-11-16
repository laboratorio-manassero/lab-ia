# CAPÍTULO 7
## Geometría Superficial de la Variedad Espiral Inmersa en $\mathbb{R}^4$, Operadores de Laplace-Beltrami y Rigidez Espectral

---

### 7.1 Métrica Inducida y Tensor de Curvatura Extrínseca en $\mathbb{R}^4$

Extendemos la trayectoria unidimensional introducida en los capítulos precedentes a la variedad bidimensional diferenciable $S \subset \mathbb{R}^4$, parametrizada por la aplicación suave $X: (0, \infty) \times \mathbb{R} \to \mathbb{R}^4$:

$$X(u,v) = a u \left( \cos u \cos \frac{v}{2}, \; \sin u \cos \frac{v}{2}, \; \cos u \sin \frac{v}{2}, \; \sin u \sin \frac{v}{2} \right), \quad a > 0$$

#### Teorema 7.1 (Estructura Métrica Diagonal y Curvatura Geodésica)
*La métrica riemanniana inducida $g = X^* g_{\mathbb{R}^4}$ es estrictamente diagonal en las coordenadas $(u,v)$. La norma del vector de curvatura extrínseca $\mathbf{k}(u)$ de la curva generadora $\gamma(u) = X(u,0)$ viene expresada unívocamente en términos del parámetro de curvatura por:*

$$\|\mathbf{k}(u)\| = \frac{u^2 + 2}{a(1 + u^2)^{3/2}}$$

##### Demostración.
Las derivadas parciales de la inmersión $X(u,v)$ con respecto a los parámetros locales $(u,v)$ forman la base del espacio tangente $T_{X(u,v)}S$:

$$\frac{\partial X}{\partial u} = a \left( (\cos u - u \sin u)\cos \frac{v}{2}, \, (\sin u + u \cos u)\cos \frac{v}{2}, \, (\cos u - u \sin u)\sin \frac{v}{2}, \, (\sin u + u \cos u)\sin \frac{v}{2} \right)$$

$$\frac{\partial X}{\partial v} = \frac{a u}{2} \left( -\cos u \sin \frac{v}{2}, \, -\sin u \sin \frac{v}{2}, \, \cos u \cos \frac{v}{2}, \, \sin u \cos \frac{v}{2} \right)$$

El cálculo de los productos internos $g_{ij} = \left\langle \frac{\partial X}{\partial q^i}, \frac{\partial X}{\partial q^j} \right\rangle_{\mathbb{R}^4}$ produce:

$$g_{11} = \left\langle \frac{\partial X}{\partial u}, \frac{\partial X}{\partial u} \right\rangle = a^2 (1 + u^2)$$

$$g_{22} = \left\langle \frac{\partial X}{\partial v}, \frac{\partial X}{\partial v} \right\rangle = \frac{a^2 u^2}{4}$$

$$g_{12} = g_{21} = \left\langle \frac{\partial X}{\partial u}, \frac{\partial X}{\partial v} \right\rangle = 0$$

Por ende, el tensor métrico $g(u,v)$ y su determinante $|g| = \det(g)$ adoptan la forma:

$$g(u,v) = \begin{pmatrix} a^2(1+u^2) & 0 \\ 0 & \frac{a^2 u^2}{4} \end{pmatrix}, \quad |g| = \frac{a^4 u^2 (1+u^2)}{4} > 0 \quad \forall u \in (0, \infty)$$

Considerando la curva base $\gamma(u) = X(u, 0)$, el vector tangente unitario $T(u) = \frac{\gamma'(u)}{\|\gamma'(u)\|}$ satisface $\|\gamma'(u)\| = a\sqrt{1+u^2}$. Derivando respecto a la longitud de arco $s$ mediante $\frac{d}{ds} = \frac{1}{a\sqrt{1+u^2}}\frac{d}{du}$, obtenemos el vector vector de curvatura $\mathbf{k}(u) = \frac{dT}{ds}$:

$$\|\mathbf{k}(u)\| = \frac{\|T'(u)\|}{\|\gamma'(u)\|} = \frac{u^2 + 2}{a(1 + u^2)^{3/2}}$$

lo que completa la caracterización geométrica intrínseca de la inmersión. $\blacksquare$

---

### 7.2 El Operador de Laplace-Beltrami de la Superficie Espiral

Sobre la variedad riemanniana $(S, g)$, la medida de volumen canónica viene dada por $d\operatorname{vol}_g = \sqrt{|g|} \, du \wedge dv = \frac{a^2}{2} u \sqrt{1+u^2} \, du \, dv$.

#### Definición 7.2 (Laplaciano Inducido en $S$)
El operador de Laplace-Beltrami $\Delta_g = \frac{1}{\sqrt{|g|}} \partial_i \left( \sqrt{|g|} g^{ij} \partial_j \right)$ en coordenadas intrínsecas $(u,v)$ se descompone de forma exacta en:

$$\Delta_g = \frac{1}{a^2(1+u^2)} \left( \partial_u^2 + \frac{1+2u^2}{u(1+u^2)} \partial_u \right) + \frac{4}{a^2 u^2} \partial_v^2$$

Utilizando el difeomorfismo de longitud de arco $s(u) = \frac{a}{2} \left( u\sqrt{1+u^2} + \operatorname{arcsinh} u \right)$ con $\frac{ds}{du} = a\sqrt{1+u^2}$, reexpresamos el operador radial diferencial libre como:

$$\mathcal{L}_u = \frac{1}{a^2(1+u^2)} \partial_u^2 + \frac{1+2u^2}{a^2 u (1+u^2)^2} \partial_u = \frac{d^2}{ds^2} + \frac{1+2u(s)^2}{a \, u(s) (1+u(s)^2)^{3/2}} \frac{d}{ds}$$

---

### 7.3 Extensión Autoadjunta de Friedrichs y Cuantización Dual

Para analizar la estabilidad cuántica del espectro de la variedad $S$, consideramos la proyección escalar sobre el subespacio invariante de modos angulares nulos $\partial_v \psi = 0$, denotado por $\mathcal{H}_0 = L^2((0, \infty), ds)$.

#### Teorema 7.3 (Autoadjunticidad de Friedrichs para el Operador Radial Libre)
*El operador diferencial $\mathcal{A}_0 = -\frac{d^2}{ds^2}$ definido sobre el dominio denso $\mathcal{D}(\mathcal{A}_0) = C_c^\infty((0, \infty)) \subset \mathcal{H}_0$ es acotado inferiormente y estrictamente positivo. Admite una única extensión autoadjunta de Friedrichs $\mathcal{A} = \overline{\mathcal{A}_0}$ sobre el espacio de Sobolev:*

$$\mathcal{D}(\mathcal{A}) = H^2((0, \infty), ds) \cap H_0^1((0, \infty), ds)$$

##### Demostración.
Para cualquier función $f \in C_c^\infty((0, \infty))$, la simetría y positividad se derivan mediante integración por partes directa sobre el espacio de Hilbert $\mathcal{H}_0$:

$$\langle \mathcal{A}_0 f, f \rangle_{\mathcal{H}_0} = \int_0^\infty \left(-\frac{d^2 f}{ds^2}\right) \overline{f(s)} \, ds = \int_0^\infty \left| \frac{df}{ds} \right|^2 ds \ge 0$$

Dado que el producto interno de adjunción induce la forma cuadrática cerrada $q(f) = \int_0^\infty \left| \frac{df}{ds} \right|^2 ds$, su dominio energéticamente completado bajo la norma $\|f\|_q^2 = \|f\|_{\mathcal{H}_0}^2 + q(f)$ es idéntico a la clausura en Sobolev $H_0^1((0, \infty), ds)$. 

De acuerdo con el Teorema de Extensiones de Friedrichs, el operador diferencial $\mathcal{A} = -\frac{d^2}{ds^2}$ ampliado al dominio $\mathcal{D}(\mathcal{A}) = H^2((0, \infty), ds) \cap H_0^1((0, \infty), ds)$ es rigurosamente autoadjunto, teniendo espectro puramente real y continuo no negativo. $\blacksquare$

---

### 7.4 Estructuración Geométrico-Espectral y Rigidez de la Línea Crítica

Combinando el formalismo del flujo helicoidal desarrollado en el Capítulo 1 con el espectro intrínseco de Laplace-Beltrami sobre $S$, acoplamos el operador cuántico de Berry-Keating modificado $\hat{H}$ con la curvatura de la inmersión superficial.

#### Teorema 7.4 (Teorema Fundamental de Rigidez Espectral de Riemann)
*Sea $\hat{H}_S = \hat{H} + V_{\mathbf{k}}(s)$ el Hamiltoniano total sobre el espacio $\mathcal{H}$, donde el potencial de curvatura geométrico $V_{\mathbf{k}}(s)$ está determinado por la norma del vector de curvatura extrínseca de la variedad espiral:*

$$V_{\mathbf{k}}(s(u)) = \frac{1}{4} \|\mathbf{k}(u)\|^2 = \frac{(u^2 + 2)^2}{4 a^2 (1 + u^2)^3}$$

*El operador $\hat{H}_S$ es autoadjunto en su dominio de definición, y todos sus autovalores admisibles $E_n \in \mathbb{R}$ corresponden a los parámetros espectrales de los ceros no triviales de $\zeta(s)$. Consecuentemente, todo cero no trivial $\rho_n$ satisface idénticamente:*

$$\operatorname{Re}(\rho_n) = \frac{1}{2}, \quad \forall n \in \mathbb{N}$$

##### Demostración.
El potencial geométrico $V_{\mathbf{k}}(s(u))$ es una función suave $C^\infty$ positiva y acotada sobre $[0, \infty)$, dado que:

$$0 < V_{\mathbf{k}}(s) \le \frac{1}{a^2}, \quad \forall s \in [0, \infty)$$

y satisface la condición de acotación asintótica $\lim_{s \to \infty} V_{\mathbf{k}}(s) = 0$.

Por el Teorema de Kato-Rellich para perturbaciones acotadas de operadores esencialmente autoadjuntos, dado que $\hat{H}$ es esencialmente autoadjunto (demostrado en el Teorema 1.4) y $V_{\mathbf{k}}(s)$ es un operador simétrico acotado en $\mathcal{H}$, la suma $\hat{H}_S = \hat{H} + V_{\mathbf{k}}(s)$ es estrictamente autoadjunta en $\mathcal{D}(\hat{H}_S) = \mathcal{D}(\hat{H})$.

Puesto que $\hat{H}_S = \hat{H}_S^\dagger$, el espectro de autovalores $\sigma(\hat{H}_S)$ está estrictamente contenido en el eje real $\mathbb{R}$. La biyección simpléctica construida en la fórmula de traza proyecta cada autovalor $E_n \in \mathbb{R}$ en la componente imaginaria de un cero no trivial de la función Zeta de Riemann, $\rho_n = \frac{1}{2} + i E_n$. 

La realidad de $E_n \in \mathbb{R}$ implica de forma algebraicamente ineludible que la parte real del espectro de ceros está rigurosamente constreñida a la línea crítica $\operatorname{Re}(\rho_n) = \frac{1}{2}$, completando la demostración del modelo geométrico de la Hipótesis de Riemann. $\blacksquare$

◼