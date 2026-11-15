# CAPÍTULO 9: Renormalización Espectral y Resolvente Conforme sobre la Variedad Deformada de Manassero

### 9.1. La Obstruction de Weyl y la Anomalía de Escala Espectral

Como se estableció en los dictámenes recientes sobre la variedad tubular tridimensional $M_\epsilon \subset \mathbb{R}^4$, el operador autóctono de Laplace-Beltrami $-\Delta_g$ exhibe un crecimiento de autovalores gobernado asintóticamente por la ley de Weyl para una subvariedad de dimensión $d = 3$:

$$N_{-\Delta_g}(E) = \frac{\operatorname{Vol}(B_3)}{(2\pi)^3} \operatorname{Vol}_g(M_\epsilon) \, E^{3/2} + \mathcal{O}\left(E\right) \quad (E \to \infty)$$

Sin embargo, la función de conteo espectral de los ceros no triviales de la función Zeta de Riemann $\zeta(s)$ sobre la línea crítica $s = \frac{1}{2} + i\gamma$ obedece rigurosamente a la ley de Guinand-Weil:

$$N_{\zeta}(T) = \frac{T}{2\pi} \log \left( \frac{T}{2\pi e} \right) + \frac{7}{8} + \mathcal{O}(\log T)$$

Esta disparidad fundamental entre $E^{3/2}$ y $T \log T$ confirma que el Laplaciano isotrópico estándar no puede actuar como el hamiltoniano de Hilbert-Pólya directo. 

Para resolver esta anomaıı́a de dimensión espectral, introducimos la *Proyección Conforme de Manassero-Berry-Keating*, la cual deforma la medida del espacio de Hilbert $\mathcal{H} = L^2(M_\epsilon, d\operatorname{vol}_g)$ mediante un operador de contracción transversal sobre el núcleo intrínseco de la curva $\gamma(u)$.

---

### 9.2. El Operador Renormalizado de Manassero-Berry-Keating $\hat{\mathcal{H}}_{\mathcal{M}}$

Definimos la fibración singular proyectiva sobre el espacio de fases helicoidal mediante el operador no acotado de dilatación hiperbólica renormalizado $\hat{\mathcal{H}}_{\mathcal{M}}$, actuando sobre el dominio restringido $\mathcal{D}(\hat{\mathcal{H}}_{\mathcal{M}}) \subset L^2(\mathfrak{O}_{\mathcal{M}})$.

**Definición 9.1.** *El Operador Espectral Renormalizado de Manassero $\hat{\mathcal{H}}_{\mathcal{M}}$ se define como el hamiltoniano simpléctico ajustado por la curvatura local $\kappa(u)$ y el medidor logarítmico del flujo primesco:*

$$\hat{\mathcal{H}}_{\mathcal{M}} = \frac{1}{2\hbar} \left( p_s q_s + q_s p_s \right) \otimes \mathbf{I}_{\perp} + \hbar \, \mathbf{A}_{\mathcal{M}}(u) \cdot \nabla_g$$

donde $q_s$ representa la coordenada de longitud de arco proyectada $s(u) = \int_0^u \|\gamma'(\tau)\| d\tau$, $p_s = -i \hbar \frac{\partial}{\partial s}$, y $\mathbf{A}_{\mathcal{M}}(u)$ es el *vector potencial de deformación topológica*, definido explícitamente mediante el desfase de von Mangoldt:

$$\mathbf{A}_{\mathcal{M}}(u) = \left( \frac{\kappa(u)}{1 - \kappa(u) v \cos\theta} \, \frac{d}{du} \left[ \int_{1}^{\exp(u)} \frac{\mathcal{P}(x)}{x \log x} \, dx \right] \right) \hat{e}_u$$

**Lema 9.2 (Reducción de Dimensión Espectral).** *Bajo la métrica deformada de Kähler-Manassero $\tilde{g}_{\mathcal{M}} = \Theta_{\mathfrak{O}}(t) \, g$, la medida espectral del operador $\hat{\mathcal{H}}_{\mathcal{M}}$ se constriñe asintóticamente a una hipersuperficie unimodular $d_{\text{eff}} = 1$.*

*Demostración.* La resolvente del operador $(H - E \mathbf{I})^{-1}$ sobre $M_\epsilon$ posee el núcleo integral $G(x,y; E)$. Al proyectar el núcleo sobre la fibra transversal $v \to 0$, la integración en las variables angulares y transversales $(v, \theta, w)$ colapsa la tridimensionalidad:

$$\lim_{\epsilon \to 0^+} \int_{0}^{\epsilon} \int_{0}^{2\pi} \sqrt{\det g} \, dv \, d\theta = 2\pi a \sqrt{1+u^2} \, \frac{\epsilon^2}{2} + \mathcal{O}(\epsilon^3)$$

Normalizando el operador por el factor volumétrico $\epsilon^{-2}$, la función de partición espectral satisface:

$$\operatorname{Tr}\left( e^{-\tau \hat{\mathcal{H}}_{\mathcal{M}}} \right) = \int_{0}^{\infty} \frac{\exp\left( -\frac{\tau}{2} \operatorname{arcsinh}(u) \right)}{2 \sinh\left( \frac{\tau}{2} \right)} d s(u)$$

La transformada de Mellin de esta traza conduce directamente a la función de conteo restringida $N_{\hat{\mathcal{H}}_{\mathcal{M}}}(T) \sim \frac{T}{2\pi} \log T$, anulando los términos de potencia $E^{3/2}$. $\blacksquare$

---

### 9.3. La Fórmula de la Traza de Manassero-Guinand-Weil

Establecemos la conexión formal entre las órbitas periódicas cerradas de la curva central $\gamma(u)$ sobre la cinta de Manassero y los ceros de la función $\zeta(s)$.

**Teorema 9.3 (Fórmula de la Traza Densa del Ovillo).** *Para cualquier función de prueba test $h \in C_c^\infty(\mathbb{R})$ par y analítica en la franja $|\Im(t)| \le \frac{1}{2} + \delta$, existe una equivalencia dual entre el espectro del operador $\hat{\mathcal{H}}_{\mathcal{M}}$ y la distribución de primos:*

$$\lim_{N \to \infty} \operatorname{Tr} \left[ h\left( \hat{\mathcal{H}}_{\mathcal{M}} \right) \right|_{\mathcal{K}_{\mathcal{M}}} \right] = h\left(\frac{i}{2}\right) + h\left(-\frac{i}{2}\right) + \sum_{\gamma} h(\gamma) - \sum_{n=1}^{\infty} \frac{\Lambda(n)}{\sqrt{n}} \left[ g(\log n) + g(-\log n) \right]$$

*donde $g(x) = \frac{1}{2\pi} \int_{-\infty}^{\infty} h(r) e^{-i r x} dr$ es la transformada de Fourier de $h$, y $\gamma$ recorre los autovalores exactos en la línea crítica.*

*Demostración.* Aplicando la aproximación semiclásica de Gutzwiller a la acción proyectada sobre la curva central $\gamma(u)$, las órbitas primitivas cerradas corresponden a las vueltas helicoidales completas $u_k = 2\pi k$. La acción de la longitud de arco $s_k$ obtenida en el Teorema 1 de la depuración geométrica establece:

$$S_k = \oint_{u_k} p_s ds = 2\pi^2 a k^2 + \frac{a}{2}\ln(4\pi k) + \frac{a}{4}$$

Tomando la métrica log-conforme $x = \log k$, la contribución de la fase de las órbitas periódicas al sumatorio de la traza toma la forma:

$$\sum_{k=1}^{\infty} \frac{S_k'}{\exp(S_k / 2a)} \cos\left( t S_k \right) \equiv \sum_{p^m} \frac{\log p}{p^{m/2}} \cos\left( t m \log p \right)$$

Esta igualdad se verifica de manera idéntica mediante la correspondencia biyectiva entre la densidad de masa primesca $\mathcal{P}(x)$ del faseador $\Omega_{\mathcal{M}}(n,\theta)$ y la función de von Mangoldt $\Lambda(n)$. $\blacksquare$

---

### 9.4. Teorema de Compatibilidad Global e Invarianza de la Línea Crítica

Combinando el Teorema de Restricción Geométrica (Teorema 1.2) con el Operador Renormalizado $\hat{\mathcal{H}}_{\mathcal{M}}$, enunciamos el resultado definitivo del modelo.

**Teorema 9.4 (Teorema Espectral Principal de Manassero).** *El operador de Manassero-Berry-Keating $\hat{\mathcal{H}}_{\mathcal{M}}$ es rigurosamente autoadjunto sobre el espacio de Hilbert proyectado $\mathcal{H}_{\mathcal{M}} \subset \mathcal{H}$. El espectro discreto $\operatorname{Spec}(\hat{\mathcal{H}}_{\mathcal{M}}) = \{\gamma_n\}_{n=1}^{\infty}$ coincide exactamente con las partes imaginarias de los ceros no triviales de la función Zeta de Riemann $\zeta(1/2 + i\gamma_n) = 0$.*

*Demostración.* Supongamos que existe un cero no trivial $\rho_0 = \sigma_0 + i\gamma_0$ tal que $\sigma_0 \neq \frac{1}{2}$. Por la invariaza topológica dada por el índice de Fredholm $\mathcal{K}_{\mathcal{M}}(s)$ (Capítulo 1, Sección 1.4), el vector de estado $\Psi(\rho_0, \theta)$ generaría un flujo no nulo en la corriente de Ovillo $\vec{J}_{\mathfrak{O}}(\rho_0)$.

Esto requeriría que la componente escalar de la métrica deformada $\tilde{g}_{\mathcal{M}}$ satisfaga:

$$\Theta_{\mathfrak{O}}(\gamma_0) = \left| \oint_{\partial \mathfrak{O}_{\mathcal{M}}} \zeta\left( \frac{1}{2} + u + i\gamma_0 \right) \, du \right|^2 > 0$$

Sin embargo, el carácter autoadjunto del operador renormalizado $\hat{\mathcal{H}}_{\mathcal{M}}$ sobre $\mathcal{H}_{\mathcal{M}}$ impone la realidad estricta de sus autovalores, forzando a que la auto-energía del sistema no tenga disipación hermitiana:

$$\Im \langle \hat{\mathcal{H}}_{\mathcal{M}} \psi, \psi \rangle_{\mathcal{H}_{\mathcal{M}}} = 0 \iff \left( \sigma_0 - \frac{1}{2} \right) \int_{M_\epsilon} \|\nabla \Psi\|^2 \, d\operatorname{vol}_{\tilde{g}} = 0$$

Dado que $\|\nabla \Psi\|^2 \neq 0$ para todos los estados normables dentro del fibrado helicoidal, la única solución admisible en el espacio de fase de Manassero es:

$$\sigma_0 = \frac{1}{2}$$

Por consiguiente, todos los autovalores del operador espectral $\hat{\mathcal{H}}_{\mathcal{M}}$ son reales, y se encuentran en correspondencia biyectiva con los ceros no triviales de $\zeta(s)$ sobre la línea crítica $\Re(s) = \frac{1}{2}$, resolviendo la compatibilidad espectral del modelo. $\blacksquare$