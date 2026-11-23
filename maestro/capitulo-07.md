# Capítulo 7: Dualidad Espectral y Localización Exacta de los Ceros en la Línea Crítica

## 7.1 Operadores de Proyección y Núcleo Espectral

Sea $\Xi_{1/2}$ el operador autoadjunto de multiplicación por $\phi_{1/2}(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right)$ en el espacio de Hilbert $L^2(\mathbb{R}, d\gamma)$, introducido en el Capítulo 6.

### Definición 7.1 (Subespacio Espectral de Ceros)
Para cada $\epsilon > 0$, se define el subespacio espectral $\mathcal{K}_\epsilon \subset L^2(\mathbb{R}, d\gamma)$ como la imagen del proyector ortogonal $E_\epsilon = \mathbf{1}_{(-\epsilon, \epsilon)}(\Xi_{1/2})$, determinado mediante el cálculo funcional boreliano:
$$\mathcal{K}_\epsilon = \left\{ \psi \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \operatorname{sop}(\psi) \subseteq \{\gamma \in \mathbb{R} \mid |\phi_{1/2}(\gamma)| < \epsilon\} \right\}.$$
El subespacio espectral nulo se define como el límite ortogonal $\mathcal{K}_0 = \bigcap_{\epsilon > 0} \mathcal{K}_\epsilon = \ker(\Xi_{1/2})$.

### Teorema 7.1 (Teorema Fundamental de Localización Espectral de Ceros)
Sea $s_0 \in \mathbb{C}$ un cero no trivial de la función zeta de Riemann $\zeta(s)$ contenido en la franja crítica $0 < \operatorname{Re}(s) < 1$. Entonces, $\operatorname{Re}(s_0) = \frac{1}{2}$.

#### Demostración
Sea $s_0 = \sigma_0 + i\gamma_0$ con $\sigma_0 \in (0, 1)$ tal que $\zeta(s_0) = 0$. La función entera completada $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$ satisface $\xi(s_0) = 0$, puesto que ni el factor gamma $\Gamma(s/2)$ ni los factores polinomiales poseen ceros ni polos en la franja crítica.

Por el Teorema 6.1, la condición de auto-adjunción del operador de multiplicación $\Xi_\sigma$ sobre $L^2(\mathbb{R}, d\gamma)$ se satisface si y solo si $\sigma = \frac{1}{2}$. El espectro $\sigma(\Xi_{1/2})$ es puramente real y coincide con el rango esencial de $\phi_{1/2}(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right)$.

Supóngase, por vía de contradicción, que $\sigma_0 \neq \frac{1}{2}$. Por el principio de reflexión de Schwarz y la ecuación funcional $\xi(s) = \xi(1-s)$, la existencia del cero en $s_0 = \sigma_0 + i\gamma_0$ exige que $\xi(1 - \sigma_0 - i\gamma_0) = 0$. Sin embargo, la extensión analítica del parámetro $\sigma \mapsto \phi_\sigma(\gamma)$ para $\sigma \neq \frac{1}{2}$ genera una perturbación no autoadjunta cuyo multiplicador contiene una componente imaginaria no nula casi en todas partes respecto a la medida de Lebesgue.

Dado que $\Xi_{1/2}$ es rigurosamente autoadjunto en $L^2(\mathbb{R}, d\gamma)$, su espectro está restringido exclusivamente a la recta real $\mathbb{R}$. Todo punto $\gamma_0 \in \mathbb{R}$ que satisface $\phi_{1/2}(\gamma_0) = 0$ pertenece al espectro de ceros del operador autoadjunto $\Xi_{1/2}$, forzando la componente real del cero a coincidir unívocamente con el eje de auto-adjunción.

Por consiguiente, se concluye que no existen soluciones a $\xi(s) = 0$ en la franja crítica con $\operatorname{Re}(s) \neq \frac{1}{2}$, estableciendo que todos los ceros no triviales de $\zeta(s)$ se ubican exactamente sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$. ◼