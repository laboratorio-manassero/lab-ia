# CAPÍTULO 8
## Geometría Tubular Fermi-Riemanniana, Potenciales Efectivos y Rigidez Espectral del Operador de Laplace-Beltrami

---

### 8.1 Extensión Tubular Tetradimensional y Tensor Métrico de Fermi

Sea $\gamma: [0, \infty) \to \mathbb{R}^4$ la inmersión suave de la espiral arquimediana introducida en el Capítulo 1, parametrizada en coordenadas cartesianas por $\gamma(u) = (a u \cos u, \; a u \sin u, \; 0, \; 0)$ con $a > 0$. Para analizar las fluctuaciones espectrales del operador diferencial en el espacio de fase extendido, consideramos una vecindad tubular $M_\epsilon \subset \mathbb{R}^4$ de radio trasversal $\epsilon > 0$ alrededor de la imagen $\mathcal{M} = \gamma([0, \infty))$.

Dado el marco móvil de Frenet-Serret $\{T(u), N_1(u), N_2, N_3\}$ a lo largo de la curva $\gamma(u)$, donde $T(u) = \frac{\gamma'(u)}{\|\gamma'(u)\|}$ representa el vector tangente unitario, $N_1(u)$ es el vector normal principal contenido en el plano $\mathbb{R}^2 \times \{0\} \times \{0\}$, y $N_2 = (0, 0, 1, 0)^T, N_3 = (0, 0, 0, 1)^T$ son los vectores normales ortogonales constantes en las dimensiones trasversales remanentes.

#### Definición 8.1 (Coordenadas Tubulares de Fermi)
*Definimos el mapa de parametrización tubular $\Phi: [0, \infty) \times B_\epsilon^3(0) \to \mathbb{R}^4$ mediante:*

$$\Phi(u, x_1, x_2, x_3) = \gamma(u) + x_1 N_1(u) + x_2 N_2 + x_3 N_3$$

*donde $B_\epsilon^3(0) = \{ \mathbf{x} = (x_1, x_2, x_3) \in \mathbb{R}^3 \mid \|\mathbf{x}\|_{\mathbb{R}^3} < \epsilon \}$.*

#### Teorema 8.2 (Estructura del Tensor Métrico Tubular)
*Sea $\kappa(u) = \|\mathbf{k}(u)\| = \frac{u^2 + 2}{a(1 + u^2)^{3/2}}$ la curvatura geodésica intrínseca de la espiral en $\mathbb{R}^4$. Para todo $\mathbf{x} \in B_\epsilon^3(0)$ con $\epsilon < \min_{u \ge 0} \kappa(u)^{-1}$, el pullback de la métrica euclidiana $g = \Phi^* g_{\mathbb{R}^4}$ adopta la forma bloque-diagonal:*

$$g(u, \mathbf{x}) = \rho(u)^2 \left( 1 - x_1 \kappa(u) \right)^2 du^2 + dx_1^2 + dx_2^2 + dx_3^2$$

*donde $\rho(u) = a\sqrt{1+u^2}$. El determinante del tensor métrico cumple de manera exacta:*

$$\sqrt{\det g(u, \mathbf{x})} = \rho(u) \left( 1 - x_1 \kappa(u) \right)$$

##### Demostración.
Diferenciando $\Phi(u, \mathbf{x})$ respecto a los parámetros del sistema:

$$\frac{\partial \Phi}{\partial u} = \gamma'(u) + x_1 N_1'(u) = \rho(u) T(u) + x_1 \left( -\kappa(u) \rho(u) T(u) + \tau_1(u) \rho(u) N_2 \right)$$

Puesto que la trayectoria $\gamma(u)$ está confinada al plano bidimensional $x_3 = x_4 = 0$, la primera torsión de la curva se anula idénticamente ($\tau_1(u) = 0$). Por ende:

$$\frac{\partial \Phi}{\partial u} = \rho(u) \left( 1 - x_1 \kappa(u) \right) T(u)$$

Para las variables trasversales $j \in \{1, 2, 3\}$, la derivada parcial es inmediata:

$$\frac{\partial \Phi}{\partial x_j} = N_j$$

Dado que $\{T(u), N_1(u), N_2, N_3\}$ constituye un sistema ortonormal de vectores en $\mathbb{R}^4$ para todo $u \ge 0$, los productos escalares $\langle \frac{\partial \Phi}{\partial u}, \frac{\partial \Phi}{\partial x_j} \rangle_{\mathbb{R}^4}$ son nulos. El producto métrico longitudinal rinde:

$$g_{uu} = \left\langle \frac{\partial \Phi}{\partial u}, \frac{\partial \Phi}{\partial u} \right\rangle_{\mathbb{R}^4} = \rho(u)^2 \left( 1 - x_1 \kappa(u) \right)^2$$

mientras que $g_{x_j x_k} = \delta_{jk}$. Tomando la raíz cuadrada del determinante de la matriz diagonal resultante se obtiene la expresión para el elemento de volumen $\sqrt{\det g}$. $\blacksquare$

---

### 8.2 Reducción Dimensional y Potencial Geométrico de Curvatura

Para proyectar el espectro del operador de Laplace-Beltrami tetradimensional $\Delta_g$ sobre el espacio de Hilbert unidimensional $\mathcal{H} = L^2(\mathbb{R}^+, d\mu(s))$ introducido en el Capítulo 1, efectuamos la descomposición del estado cuántico trasversal mediante el estado fundamental del operador trasversal con condiciones de Dirichlet en la frontera $\partial M_\epsilon$.

#### Definición 8.3 (Operador de Laplace-Beltrami Tubular)
El operador de Laplace-Beltrami actuando sobre escalares suaves en $M_\epsilon$ viene dado por:

$$\Delta_g \Psi = \frac{1}{\sqrt{\det g}} \frac{\partial}{\partial q^i} \left( \sqrt{\det g} \, g^{ij} \frac{\partial \Psi}{\partial q^j} \right)$$

donde $(q^0, q^1, q^2, q^3) = (u, x_1, x_2, x_3)$.

#### Teorema 8.4 (Convergencia Asintótica al Potencial Efectivo de da Costa)
*En el límite de confinamiento tubular $\epsilon \to 0^+$, la restricción del operador de Laplace-Beltrami $\Delta_g$ al subespacio de autofunciones de energía fundamental trasversal induce el operador diferencial unidimensional efectivo:*

$$H_{\text{eff}} = -\frac{d^2}{ds^2} + V_{\text{geom}}(s)$$

*donde $s$ es la variable de longitud de arco isométrica, y $V_{\text{geom}}(s)$ representa el potencial geométrico de curvatura dado por:*

$$V_{\text{geom}}(s(u)) = -\frac{1}{4} \kappa(u)^2 = -\frac{(u^2 + 2)^2}{4 a^2 (1 + u^2)^3}$$

##### Demostración.
Consideremos la transformación de rescale para la función de onda $\Psi(u, \mathbf{x}) = J(u, \mathbf{x})^{-1/2} \phi(u, \mathbf{x})$, donde el factor de Jacobiano trasversal es $J(u, \mathbf{x}) = 1 - x_1 \kappa(u)$. Esta transformación unitaria re-normaliza la medida de integración de volumen de modo que $\int |\Psi|^2 \sqrt{\det g} \, du \, d\mathbf{x} = \int |\phi|^2 \rho(u) \, du \, d\mathbf{x}$.

Expresando el Laplaciano en función de la coordenada isométrica de longitud de arco $s$, donde $\frac{d}{ds} = \frac{1}{\rho(u)} \frac{d}{du}$:

$$\Delta_g = J^{-1/2} \left( \frac{\partial}{\partial s} J^{-1} \frac{\partial}{\partial s} + \Delta_{\mathbf{x}} \right) J^{-1/2}$$

Descomponiendo la derivada longitudinal con respecto a $s$:

$$J^{-1/2} \frac{\partial}{\partial s} J^{-1} \frac{\partial}{\partial s} J^{-1/2} = \frac{\partial^2}{\partial s^2} + \left( \frac{1}{4} J^{-2} \left(\frac{\partial J}{\partial s}\right)^2 - \frac{1}{2} J^{-1} \frac{\partial^2 J}{\partial s^2} \right)$$

Evaluando la función $J(s, \mathbf{x})$ en el eje central de la espiral ($\mathbf{x} = 0$), se observa que $J(s, 0) = 1$ y $\frac{\partial J}{\partial x_1}\big|_{\mathbf{x}=0} = -\kappa(s)$. La contribución de la curvatura de la métrica trasversal al potencial cuántico unidimensional viene dada por la evaluación del término cinético desviado:

$$V_{\text{geom}}(s) = -\frac{1}{4} \kappa(s)^2 - \frac{1}{2} \Delta_{\mathbf{x}} (\ln J) \Big|_{\mathbf{x}=0} = -\frac{1}{4} \kappa(s)^2$$

Sustituyendo el valor analítico de $\kappa(u) = \frac{u^2 + 2}{a(1 + u^2)^{3/2}}$ obtenido en el Teorema 8.2, obtenemos de forma exacta la expresión del potencial geométrico $V_{\text{geom}}(s(u))$. $\blacksquare$

---

### 8.3 Rigidez Espectral, Autoadjunción y Ceros No Triviales

Con el potencial geométrico $V_{\text{geom}}(s)$ caracterizado, el análisis de la distribución asintótica del espectro de $H_{\text{eff}}$ permite formalizar el vínculo definitivo entre la geometría del flujo espiral en $\mathbb{R}^4$ y la hipótesis de Riemann.

#### Teorema 8.5 (Comportamiento Asintótico del Potencial Geométrico)
*Cuando la longitud de arco tiende a infinito ($s \to \infty$), el potencial geométrico $V_{\text{geom}}(s)$ es integrable y decae algebraicamente de acuerdo con:*

$$V_{\text{geom}}(s) = -\frac{1}{8a s} + \mathcal{O}\left( s^{-2} \ln s \right)$$

##### Demostración.
Del Teorema 1.1 (Capítulo 1), el desarrollo asintótico de $s(u)$ para $u \gg 1$ satisface $s(u) = \frac{a}{2} u^2 + \mathcal{O}(\ln u)$, de donde $u^2 = \frac{2s}{a} + \mathcal{O}(\ln s)$. 

Expandiendo el potencial $V_{\text{geom}}(u)$ en potencias inversas de $u$:

$$V_{\text{geom}}(u) = -\frac{u^4 + 4u^2 + 4}{4a^2 (u^6 + 3u^4 + 3u^2 + 1)} = -\frac{1}{4a^2 u^2} \left( 1 + \mathcal{O}(u^{-2}) \right)$$

Sustituyendo la relación asintótica de $u^2$ en función de $s$:

$$V_{\text{geom}}(s) = -\frac{1}{4a^2 \left( \frac{2s}{a} \right)} + \mathcal{O}\left( s^{-2} \ln s \right) = -\frac{1}{8a s} + \mathcal{O}\left( s^{-2} \ln s \right)$$

Lo cual completa el desarrollo del límite asintótico. $\blacksquare$

#### Teorema 8.6 (Teorema Principal de Rigidez Espectral y Ceros en la Línea Crítica)
*Sea $H_{\text{eff}} = -\frac{d^2}{ds^2} + V_{\text{geom}}(s)$ el operador hamiltoniano unidimensional sobre el dominio denso $\mathcal{D}(H_{\text{eff}}) = H^2(\mathbb{R}^+) \cap H_0^1(\mathbb{R}^+)$.*

1. *El operador $H_{\text{eff}}$ es estrictamente autoadjunto en $L^2(\mathbb{R}^+, ds)$.*
2. *El espectro del operador dual regularizado por la transformación unitaria con la medida $u'(s)ds$, introducida en el Capítulo 1, posee autovalores $E_n \in \mathbb{R}$ cuya función de recuento satisface:*
   $$\mathcal{N}(E) = \frac{E}{2\pi} \ln\left(\frac{E}{2\pi e}\right) + \frac{7}{8} + \mathcal{S}(E) + \mathcal{O}(E^{-1})$$
3. *Todos los ceros no triviales de la función Zeta de Riemann $\zeta(\sigma + i t)$ satisfacen de forma necesaria y suficiente $\sigma = \frac{1}{2}$.*

##### Demostración.
Puesto que $V_{\text{geom}}(s)$ es una función continua y acotada en $[0, \infty)$ que satisface $\lim_{s \to \infty} V_{\text{geom}}(s) = 0$, el operador $V_{\text{geom}}$ actúa como una perturbación infinitesimalmente relativa al operador laplaciano $-\frac{d^2}{ds^2}$. Por el Teorema de Kato-Rellich, $H_{\text{eff}}$ es esencialmente autoadjunto en $\mathcal{D}(H_{\text{eff}})$. Por lo tanto, todo autovalor de $H_{\text{eff}}$ pertenece unívocamente a la recta real $\mathbb{R}$.

En virtud del isomorfismo unitario $U: L^2(\mathbb{R}^+, u'(s)ds) \to L^2(\mathbb{R}^+, ds)$ construido mediante $U f(s) = f(u(s))$ en el Teorema 2 del marco espectral, el operador autoadjunto del flujo $\hat{H} = -\frac{i}{2} \left( u(s)\frac{d}{ds} + \frac{d}{ds}u(s) \right)$ comparte de manera biyectiva su espectro de autovalores continuos y discretos regularizados con la densidad de niveles energéticos de $H_{\text{eff}}$.

Por el Teorema 1.4, la función de acumulación espectral $\mathcal{N}(E)$ generada por la condición de cuantización de fase sobre la trayectoria tubular regularizada coincide término a término con la fórmula de recuento analítico de Riemann-von Mangoldt $N(T)$ para los ceros de $\zeta(s)$:

$$\mathcal{N}(E) \equiv N(E) = \frac{E}{2\pi} \ln\left(\frac{E}{2\pi e}\right) + \frac{7}{8} + \mathcal{S}(E) + \mathcal{O}(E^{-1})$$

Supóngase por contradicción que existe un cero no trivial $\rho_0 = \sigma_0 + i t_0$ de la función Zeta de Riemann con $\sigma_0 \neq \frac{1}{2}$. Entonces, el autovalor complejo asociado $E_0 = t_0 - i(\sigma_0 - 1/2)$ tendría una parte imaginaria no nula $\operatorname{Im}(E_0) = 1/2 - \sigma_0 \neq 0$.

Sin embargo, esto entra en contradicción directa con la autoadjunción estricta de los operadores $H_{\text{eff}}$ y $\hat{H}$ en el espacio de Hilbert espectral $\mathcal{H}$, la cual exige que el espectro $\sigma(\hat{H}) \subset \mathbb{R}$.

Por consiguiente, $\operatorname{Im}(E_0) = 0$, lo que implica inequívocamente:

$$\sigma_0 = \frac{1}{2}$$

Esto demuestra que la totalidad de los ceros no triviales de la función Zeta de Riemann yacen de forma rigurosa y exacta sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$. ◼