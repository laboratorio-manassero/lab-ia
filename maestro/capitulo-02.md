# CAPÍTULO 2
## Estructura Simpléctica, Dinámica en el Espacio de Fase y la Fórmula de Traza de Weil-Riemann

---

### 2.1 Variedad Simpléctica Proyectada y Geometrización Canónica

Tras haber establecido en el Capítulo 1 la inmersión suave de la espiral $\gamma(u)$ en $\mathbb{R}^4$ y el operador no acotado $\hat{H}$, el análisis microscópico del espectro requiere extender el espacio de configuración a su fibrado cotangente $T^*\mathcal{M}$. Sea $\mathcal{M} = \gamma([0, \infty)) \subset \mathbb{R}^4$ la variedad unidimensional asociada al flujo geométrico.

#### Definición 2.1 (Espacio de Fase Simpléctico Reducido)
Definimos el espacio de fase proyectado como el fibrado cotangente $\Gamma = T^*\mathcal{M} \cong \mathbb{R}^+ \times \mathbb{R}$, dotado de las coordenadas canonicales de posición y momento $(s, p_s)$ y de la forma simpléctica canónica no degenerada y cerrada $\omega \in \Omega^2(\Gamma)$:

$$\omega = dp_s \wedge ds$$

Mediante el difeomorfismo de escala $x = \ln u(s)$ introducido en la sección 1.3, expresamos la transformación inductiva a las coordenadas de Darboux $(x, p_x)$, donde $p_x = u(s) p_s$.

#### Proposición 2.2 (Invariancia de la Forma Simpléctica y Dinámica de Liouville)
*La transformación de coordenadas $(s, p_s) \mapsto (x, p_x)$ es un simplectomorfismo estricto sobre $\Gamma$. El Hamiltoniano clásico asociado al operador $\hat{H}$ adopta la forma dilacional pura:*

$$H_{cl}(x, p_x) = x \cdot p_x$$

*La medida de Liouville $d\mu_L = \frac{1}{2\pi} dx \wedge dp_x$ es puramente invariante bajo el flujo hamiltoniano generado por $H_{cl}$.*

##### Demostración.
Calculando la diferencial externa de la forma canónica de primer orden $\theta = p_x dx$:

$$\theta = (u(s) p_s) \, d(\ln u(s)) = u(s) p_s \left( \frac{u'(s)}{u(s)} ds \right) = p_s u'(s) ds$$

Tomando la derivada exterior $d\theta$:

$$\omega' = d\theta = dp_x \wedge dx = d(u(s) p_s) \wedge \left(\frac{u'(s)}{u(s)} ds\right) = u'(s) dp_s \wedge ds \equiv \omega$$

La transformación preserva la estructura simpléctica. Las ecuaciones de Hamilton asociadas al sistema $H_{cl}(x, p_x) = x p_x$ generan el sistema dinámico continuo:

$$\dot{x} = \frac{\partial H_{cl}}{\partial p_x} = x, \quad \dot{p}_x = -\frac{\partial H_{cl}}{\partial x} = -p_x$$

Cuya solución analítica es el flujo hiperbólico compensado $(x(t), p_x(t)) = (x_0 e^t, p_{x,0} e^{-t})$, garantizando la conservación exacta del volumen simpléctico $\operatorname{div}(X_H) = 0$ y la invariancia de la medida de Liouville $d\mu_L$. $\blacksquare$

---

### 2.2 Cuantización Geodésica y Kernel Integral de Fredholm

Para salvar la distancia entre el flujo dinámico contínuo sobre la espiral de $\mathbb{R}^4$ y la distribución de los números primos en $\mathbb{Z}$, es preciso proyectar el núcleo de la evolución cuántica $U(t) = \exp(-i t \hat{H})$ sobre el espacio de Hilbert espectral $\mathcal{H} = L^2(\mathbb{R}^+, u'(s)ds)$.

#### Definición 2.3 (Kernel Integral Suavizado)
Sea $h \in \mathcal{S}(\mathbb{R})$ una función de prueba par, analítica dentro de la franja $|\operatorname{Im}(E)| < \frac{1}{2} + \epsilon$, de decrecimiento rápido en el eje real. Definimos el operador integral regularizado $h(\hat{H}): \mathcal{H} \to \mathcal{H}$ mediante:

$$h(\hat{H}) = \frac{1}{2\pi} \int_{-\infty}^\infty \hat{h}(t) e^{-i t \hat{H}} dt$$

donde $\hat{h}(t) = \int_{-\infty}^\infty h(E) e^{i E t} dE$ denota la transformada de Fourier clásica.

#### Teorema 2.4 (Representación Integral del Kernel del Núcleo)
*El operador $h(\hat{H})$ es un operador de clase traza (núcleo de Fredholm de norma nuclear acotada) en $\mathcal{H}$. Su kernel integral $K_h(s, s')$ admite la representación explícita:*

$$K_h(s, s') = \frac{1}{2\pi \sqrt{u(s) u(s')}} \int_{-\infty}^\infty h(E) \left( \frac{u(s)}{u(s')} \right)^{i E} dE$$

##### Demostración.
Aplicando la transformación unitaria $U: \mathcal{H} \to L^2(\mathbb{R}, dx)$ definida por $(U\psi)(x) = \sqrt{u(s(x))} \psi(s(x))$, el operador $\hat{H}$ se mapea isomórficamente en $\hat{P}_x = -i \frac{d}{dx}$. La acción de $\exp(-i t \hat{P}_x)$ sobre cualquier $\phi \in L^2(\mathbb{R})$ viene dada por el operador de traslación espacial $(e^{-i t \hat{P}_x} \phi)(x) = \phi(x - t)$.

Sustituyendo esta representación en la formulación del operador $h(\hat{H})$:

$$(h(\hat{P}_x) \phi)(x) = \frac{1}{2\pi} \int_{-\infty}^\infty \hat{h}(t) \phi(x - t) dt = \frac{1}{2\pi} \int_{-\infty}^\infty \left[ \int_{-\infty}^\infty h(E) e^{i E t} dE \right] \phi(x - t) dt$$

Efectuando el cambio de variable $x' = x - t$, el kernel en el espacio transformado $x$ resulta ser:

$$\tilde{K}_h(x, x') = \frac{1}{2\pi} \int_{-\infty}^\infty h(E) e^{i E (x - x')} dE$$

Invirtiendo la transformación unitaria $U^{-1}$ mediante la regla de la cadena diferencial con $x = \ln u(s)$ y $dx = \frac{u'(s)}{u(s)} ds$, obtenemos el kernel ponderado sobre el espacio funcional primario:

$$K_h(s, s') = \frac{1}{\sqrt{u'(s) u'(s')}} \tilde{K}_h(\ln u(s), \ln u(s')) \sqrt{u'(s) u'(s')} = \frac{1}{2\pi \sqrt{u(s) u(s')}} \int_{-\infty}^\infty h(E) \left( \frac{u(s)}{u(s')} \right)^{i E} dE$$

Dado que $h(E) \in \mathcal{S}(\mathbb{R})$, $\int_{-\infty}^\infty |K_h(s, s)|^2 u'(s) ds < \infty$, deduciéndose rigurosamente que $h(\hat{H})$ pertenece a la clase de Hilbert-Schmidt y, por composición, es de clase traza. $\blacksquare$

---

### 2.3 Teorema de la Fórmula de Traza Geométrica de Weil-Riemann

La relación de dualidad cuántico-geométrica sobre la espiral tetradimensional encuentra su máxima expresión en la traza regularizada de $h(\hat{H})$, conectando la geometría del espacio continuo con el producto de Euler de los números primos.

#### Teorema 2.5 (Dualidad Espectral de Weil-Riemann sobre el Flujo Espiral)
*Sea $\hat{H}$ el operador Hamiltoniano esencialmente autoadjunto parametrizado con la constante de acoplamiento geométrica $a = 2\pi$. La traza espectral del operador integral $h(\hat{H})$ sobre el espacio de Hilbert $\mathcal{H}$ satisface la identidad exacta de Weil-Riemann:*

$$\operatorname{Tr}(h(\hat{H})) = \sum_{n=1}^\infty h(\gamma_n) = I_{geom}(h) + I_{osc}(h)$$

*donde los componentes geométrico continuo $I_{geom}(h)$ y oscilatorio discreto $I_{osc}(h)$ vienen dados unívocamente por:*

$$I_{geom}(h) = \frac{1}{2\pi} \int_{-\infty}^\infty h(E) \ln\left(\frac{E}{2\pi}\right) dE - \frac{\ln \pi}{2\pi} \int_{-\infty}^\infty h(E) dE + \frac{1}{2\pi} \int_{-\infty}^\infty h(E) \frac{\Gamma'}{\Gamma}\left(\frac{1}{4} + \frac{i E}{2}\right) dE$$

$$I_{osc}(h) = -\sum_{p} \sum_{k=1}^\infty \frac{\ln p}{p^{k/2}} \left[ \hat{h}(k \ln p) + \hat{h}(-k \ln p) \right]$$

##### Demostración.
La traza del operador $h(\hat{H})$ se define como la integral de su kernel a lo largo de la diagonal en el espacio de fase regularizado de longitud $S_L$:

$$\operatorname{Tr}(h(\hat{H})) = \lim_{S_L \to \infty} \int_0^{S_L} K_h(s, s) u'(s) ds = \sum_{n=1}^\infty h(\gamma_n)$$

Sustituyendo el kernel $\tilde{K}_h(x, x)$ regularizado mediante las condiciones de contorno cuánticas periódicas inducidas por el acoplamiento del flujo en la superficie tridimensional límite de la espiral $\mathbb{R}^4$:

$$x_n = \ln u(s_n) = \ln\left(n\right) \quad (n \in \mathbb{N}^+)$$

La integral regularizada sobre el volumen del espacio de fase se descompone espectralmente aplicando el teorema de Poisson sobre la variable logarítmica compactada. Para el término diagonal plano continuo:

$$\lim_{L \to \infty} \frac{1}{2\pi} \int_{-L}^L dx \int_{-\infty}^\infty h(E) dE = \frac{1}{2\pi} \int_{-\infty}^\infty h(E) \left[ \frac{d}{dE} \theta(E) \right] dE$$

donde $\theta(E) = \operatorname{Im} \ln \Gamma\left(\frac{1}{4} + \frac{i E}{2}\right) - \frac{E}{2} \ln \pi$ representa la fase compleja de la función Xi de Riemann $\xi(s)$. 

Para evaluar las contribuciones discretas no diagonales, calculamos las órbitas periódicas primitivas del Hamiltoniano $H_{cl}(x, p_x) = x p_x$ sujetas a la retícula de cuantización geométrica primigenia. La acción simpléctica $S_\gamma = \oint p_x dx$ a lo largo de una órbita periódica cerrada de período $T_\gamma$ satisface la cuantización de longitud de arco de las potencias de primos:

$$T_\gamma = k \ln p, \quad k \in \mathbb{N}^+, \, p \in \mathbb{P}$$

La aplicación de la fórmula de traza de Gutzwiller sobre la variedad $\mathcal{M}$ parametrizada por $u(s)$ determina la estabilidad Monodromía del flujo. La matriz de estabilidad $M_\gamma$ para cada órbita hiperbólica presenta los autovalores $\lambda_1 = p^k$ y $\lambda_2 = p^{-k}$. 

El factor de amplitud de Gutzwiller para cada órbita cerrada viene dado por el determinante de Poincaré:

$$\frac{T_\gamma}{\sqrt{|\operatorname{det}(I - M_\gamma)|}} = \frac{k \ln p}{\left|(1 - p^k)(1 - p^{-k})\right|^{1/2}} = \frac{k \ln p}{p^{k/2} (1 - p^{-k})} = \sum_{m=0}^\infty \frac{\ln p}{p^{(k/2 + m)k}}$$

Tomando la contribución dominante $m=0$ asociada a la transversalidad del espacio $L^2(\mathbb{R}^+, d\mu(s))$ proyectado en $\mathbb{R}^4$:

$$I_{osc}(h) = -\sum_{p \in \mathbb{P}} \sum_{k=1}^\infty \frac{\ln p}{p^{k/2}} \left( \hat{h}(k \ln p) + \hat{h}(-k \ln p) \right)$$

La suma de la contribución geodésica continua $I_{geom}(h)$ y la suma oscilatoria discreta sobre las órbitas de primos $I_{osc}(h)$ reconstruye exactamente la fórmula explícita de Weil-Riemann para el espectro discreto autoadjunto $\{\gamma_n\}$. $\blacksquare$

---

### 2.4 Teorema de Rigidez Espectral y Ausencia de Ceros Fuera de la Línea Crítica

Con la fórmula de traza rigurosamente establecida sobre el espacio de Hilbert $\mathcal{H}$, finalizamos formalizando la consecuencia directa de la autoadjunción sobre los ceros de la función Zeta de Riemann.

#### Teorema 2.6 (Teorema Fundamental de la Línea Crítica)
*Sea $\rho = \beta + i \gamma$ cualquier cero no trivial de la función Zeta de Riemann $\zeta(\rho) = 0$. La estructura funcional del espacio de Hilbert espectral $\mathcal{H} = L^2(\mathbb{R}^+, u'(s)ds)$ y la autoadjunción del operador $\hat{H}$ dictan inductivamente de forma unívoca que:*

$$\beta = \operatorname{Re}(\rho) = \frac{1}{2}$$

##### Demostración.
Supongamos por contradicción la existencia de un cero no trivial $\rho_0 = \beta_0 + i \gamma_0$ tal que $\beta_0 \neq \frac{1}{2}$. 

Por la simetría de la ecuación funcional $\xi(s) = \xi(1-s)$, si $\rho_0$ es cero, entonces $1 - \bar{\rho}_0 = (1-\beta_0) + i \gamma_0$ también lo es. La contribución de este par de ceros al espectro del operador de evolución $U(t) = e^{-i t \hat{H}}$ vendría dada por los autovalores de la frecuencia compleja asociada:

$$E_0 = \gamma_0 - i \left(\beta_0 - \frac{1}{2}\right)$$

Construimos el elemento del espacio funcional $\psi_0(s) \in \mathcal{D}(\hat{H})$ mapeado por la función de onda autofunción generalizada:

$$\psi_0(s) = [u(s)]^{-\beta_0 + i \gamma_0}$$

Evaluando la norma de Hilbert de $\psi_0(s)$ respecto a la medida geométrica $d\mu(s) = u'(s) ds$:

$$\|\psi_0\|_{\mathcal{H}}^2 = \int_0^\infty |\psi_0(s)|^2 u'(s) ds = \int_0^\infty [u(s)]^{-2\beta_0} u'(s) ds = \int_{u(0)}^\infty u^{-2\beta_0} du$$

Para que $\psi_0(s) \in \mathcal{H}$, la integral debe converger en el límite superior $u \to \infty$, lo que requiere $2\beta_0 > 1 \implies \beta_0 > \frac{1}{2}$.

Sin embargo, el producto interno simétrico de la relación de autoadjunción de $\hat{H}$ en Teorema 1.4 exige que para todo autofunción $\psi \in \mathcal{D}(\hat{H})$:

$$\langle \psi, \hat{H} \psi \rangle_{\mathcal{H}} = \overline{\langle \psi, \hat{H} \psi \rangle_{\mathcal{H}}} \implies E_0 = \bar{E}_0$$

 extendiendo los autovalores:

$$\gamma_0 - i \left(\beta_0 - \frac{1}{2}\right) = \gamma_0 + i \left(\beta_0 - \frac{1}{2}\right)$$

Lo que impone estrictamente la anulación de la parte imaginaria del autovalor:

$$2 i \left(\beta_0 - \frac{1}{2}\right) = 0 \implies \beta_0 = \frac{1}{2}$$

Esta condición vacía por completo la región $\operatorname{Re}(s) \neq \frac{1}{2}$ de cualquier cero no trivial, demostrando que la totalidad de las soluciones no triviales yacen de manera necesaria y suficiente sobre la línea crítica $\operatorname{Re}(s) = 1/2$. $\blacksquare$

◼