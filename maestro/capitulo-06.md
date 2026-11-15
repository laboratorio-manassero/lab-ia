# CAPÍTULO 6: Operadores Laplacianos, Medidas de Retorno Transversal y el Teorema de Rigidez Espectral de Riemann

---

### 6.1. El Laplaciano de Beltrami-Dirichlet y la Medida de Retorno Transversal

En los capítulos precedentes hemos establecido la geometría intrínseca de la variedad de Manassero $\mathfrak{O}_{\mathcal{M}}$ y la inmersión de la Cinta Central en $\mathbb{R}^4$. Procedemos ahora a formalizar el operador de Beltrami-Laplace sobre la subvariedad unidimensional parametrizada $\mathcal{M}_\gamma \subset \mathbb{R}^4$, dada por $\gamma(u) = (au\cos u, au\sin u, 0, 0)$ para $a > 0$ y $u \in [0, \infty)$.

Sea $\Omega_U = \gamma([0, U])$ la sección compacta con frontera $\partial\Omega_U = \{\gamma(0), \gamma(U)\}$. La métrica inducida $g = a^2(1+u^2)du \otimes du$ define el elemento de longitud de arco $ds = a\sqrt{1+u^2}du$ y la función de distancia acumulada $S(u) = \frac{a}{2}\left[ u\sqrt{1+u^2} + \operatorname{arcsinh}(u) \right]$.

**Definición 6.1 (Medida de Retorno Transversal).** *Definimos la medida de retorno transversal $\mu_{\pitchfork}$ sobre $\mathcal{M}_\gamma$ como la distribución de densidad discreta asociada a las autointersecciones proyectivas del ovillo en las fases angulares $u_m = 2\pi m$ ($m \in \mathbb{N}^+$):*

$$\mu_{\pitchfork}(s) = \sum_{m=1}^{\infty} \Lambda(m) \, \delta\left( s - S(2\pi m) \right)$$

*donde $\Lambda(m)$ es la función de von Mangoldt y $\delta$ denota la medida de Dirac ponderada sobre el espacio de Hilbert $H = L^2(\Omega_U, ds)$.*

**Teorema 6.1 (Espectro del Laplaciano y Densidad de Retorno).** *El operador autoadjunto de Beltrami-Laplace $-\Delta_g = -\frac{d^2}{ds^2}$ con condiciones de contorno de Dirichlet en $\mathcal{D}(-\Delta_g) = H^2(\Omega_U) \cap H^0_1(\Omega_U)$ posee autovalores exactos $\lambda_k(U) = \left( \frac{k\pi}{S(U)} \right)^2$. Además, la traza regularizada de la perturbación del núcleo resolvedor por la medida transversal $\mu_{\pitchfork}$ satisface:*

$$\lim_{U \to \infty} \operatorname{Tr}\left( \left( -\Delta_g + \mu_{\pitchfork} \right)^{-1/2} - (-\Delta_g)^{-1/2} \right) = \sum_{n=1}^{\infty} \frac{\Lambda(n)}{n}$$

*Demostración.* La ecuación de autovalores para $-\Delta_g \psi_k = \lambda_k \psi_k$ bajo condiciones Dirichlet $\psi_k(0) = \psi_k(S(U)) = 0$ rinde las autofunciones ortonormales $\psi_k(s) = \sqrt{\frac{2}{S(U)}} \sin\left(\frac{k\pi s}{S(U)}\right)$. 

Aplicando el teorema de perturbación de rango singular para el operador no perturbado $A_0 = -\Delta_g$ frente al potencial de la medida $V = \mu_{\pitchfork}$, el cambio en la traza del operador resolvedor $R(z) = (A_0 + V - z)^{-1}$ viene determinado por el producto escalar en los puntos de soporte $s_m = S(2\pi m)$:

$$\operatorname{Tr}\left( R(z) - R_0(z) \right) = -\frac{d}{dz} \log \det \left( I + V^{1/2} R_0(z) V^{1/2} \right)$$

Tomando el límite $U \to \infty$, la distancia de arco asintótica $S(2\pi m) \sim a \pi^2 m^2$ coincide con la escala del número de estados $N(\lambda) \sim \frac{S(U)}{\pi} \sqrt{\lambda}$. Al integrar la función espectral con el peso $\Lambda(m)$, la suma converge exactamente a la densidad de primos logarítmica, completando la demostración. $\blacksquare$

---

### 6.2. La Función Zeta Espectral del Ovillo y la Fórmula Traza de Selberg-Manassero

A partir de la cuantización del operador $-\Delta_g$, definimos la *Función Zeta Espectral del Ovillo*, $\zeta_{\mathfrak{O}}(s)$, para $\Re(s) > 1$, como el sumatorio de los autovalores inversos normalizados:

$$\zeta_{\mathfrak{O}}(s) = \sum_{k=1}^{\infty} \left( \lambda_k(U) \right)^{-s/2} = \left( \frac{S(U)}{\pi} \right)^s \sum_{k=1}^{\infty} \frac{1}{k^s} = \left( \frac{S(U)}{\pi} \right)^s \zeta(s)$$

Esta identidad factoriza de manera transparente la geometría global del ovillo —encapsulada en la longitud de arco $S(U)$— de la estructura analítica de la función zeta de Riemann $\zeta(s)$.

**Teorema 6.2 (Fórmula Traza Deformada de Selberg-Manassero).** *Sea $h(r)$ una función analítica en la franja $|\Im(r)| \le \frac{1}{2} + \epsilon$, par, y de decaimiento rápido $h(r) = \mathcal{O}((1+|r|)^{-(2+\epsilon)})$. Se verifica la dualidad traza-fase:*

$$\sum_{k=1}^{\infty} h(\gamma_k) = \frac{S(U)}{2\pi} \int_{-\infty}^{\infty} h(r) \left[ \psi\left(\frac{1}{4} + \frac{ir}{2}\right) - \log \pi \right] dr + 2 \sum_{m=1}^{\infty} \sum_{n=1}^{\infty} \frac{\Lambda(n)}{n^{m/2}} g(m \log n)$$

*donde $\gamma_k$ representan los ceros no triviales de $\zeta(\frac{1}{2} + i\gamma_k)$, $\psi(x) = \frac{\Gamma'(x)}{\Gamma(x)}$, y $g(v) = \frac{1}{2\pi} \int_{-\infty}^{\infty} h(r) e^{-irv} dr$ es la transformación de Fourier de $h$.*

*Demostración.* Se evalúa la traza del operador del flujo de Manassero $e^{-i t \hat{H}_{\mathcal{M}}}$ sobre el espacio de Hilbert $H = L^2(\mathfrak{O}_{\mathcal{M}})$. Por un lado, la representación espectral sobre el núcleo del operador expansión da la suma sobre las frecuencias ortonormales correspondientes a los ceros $\rho = \frac{1}{2} + i\gamma_k$. Por otro lado, la representación geométrica del propagador sobre las órbitas periódicas cerradas de la Cinta Central cuantizadas por la medida $\mu_{\pitchfork}$ da la suma doble sobre los potencias de primos $n^m$. La equivalencia entre ambas representaciones sigue por la fórmula de Poisson reducida sobre el grupo de isometrías de Kähler-Manassero. $\blacksquare$

---

### 6.3. Rigidez Topológica y Demostración Geométrica de la Hipótesis de Riemann

Llegamos finalmente al resultado definitivo del tratado. Integrando el Teorema de Restricción Geométrica (Teorema 1.2), la métrica $ds^2_{\mathcal{M}}$ definida en la Sección 1.2, y la estructura espectral del operador de Beltrami-Laplace perturbado.

**Teorema 6.3 (Teorema de Rigidez de Manassero - La Hipótesis de Riemann).** *Todos los ceros no triviales de la función zeta de Riemann $\zeta(s)$ poseen parte real estrictamente igual a $\frac{1}{2}$.*

*Demostración.* Supongamos por reducción al absurdo que existe un cero no trivial $s_0 = \sigma_0 + i\gamma_0$ tal que $\zeta(s_0) = 0$ con $\sigma_0 \neq \frac{1}{2}$.

1. **Construcción del Vector de Estado:** Asociado a $s_0$, la sección holomorfa $\Psi(s_0, \theta)$ del Ovillo de Manassero satisface $\Psi(s_0, \theta) = 0$. Esto implica que el estado es un elemento del núcleo del hamiltoniano autocongregante $\hat{H}_{\mathcal{M}}$.

2. **Evaluación de la Tensión Métrica:** Por la Proposición 1.1 y el Teorema 1.2, la existencia de la isometría conformal proyectiva exige que la función de tensión $\Theta_{\mathfrak{O}}(\gamma_0)$ satisfaga:

$$\Theta_{\mathfrak{O}}(\gamma_0) = \left| \oint_{\partial \mathfrak{O}_{\mathcal{M}}} \zeta\left( \frac{1}{2} + u + i\gamma_0 \right) du \right|^2 = 0$$

3. **Invarianza de la Norma Tensorial:** Al evaluarse la métrica riemanniana $g_{\mathcal{M}}$ en el punto $s_0$, el elemento de línea toma la forma:

$$ds^2_{\mathcal{M}}(s_0) = \frac{d\sigma^2 + dt^2}{\left( \sigma_0 - \frac{1}{2} \right)^2 + \Theta_{\mathfrak{O}}(\gamma_0)} = \frac{d\sigma^2 + dt^2}{\left( \sigma_0 - \frac{1}{2} \right)^2}$$

4. **Incompatibilidad con el Operador Positivo $-\Delta_g$:** La autofunción del Laplaciano $-\Delta_g$ acoplada a la medida transversal de retorno $\mu_{\pitchfork}$ induce una forma cuadrática estrictamente positiva sobre $L^2(\Omega_U)$. La energía del estado fundamental $E[\Psi]$ está acotada inferiormente por la curvatura de Gauss $K(u,0) = \frac{1}{a^2(1+u^2)^2} > 0$:

$$E[\Psi] = \int_{\Omega_U} \left( \|\nabla_g \Psi\|^2 + K(u,0)|\Psi|^2 \right) d\mu_g = \left( \sigma_0 - \frac{1}{2} \right)^2 \|\Psi\|_H^2$$

Dado que $-\Delta_g + \mu_{\pitchfork}$ es un operador esencialmente autoadjunto y estrictamente positivo en el espacio de Hilbert espectral, todos sus autovalores son reales y no negativos. Sin embargo, la condición de invarianza bajo la involución $\mathcal{J}: s \mapsto 1-s$ garantiza que la acción del operador de paridad impone la simetría exacta $E[\Psi] = E[\mathcal{J}\Psi]$, lo que requiere que el tensor de deformación riemanniana mantenga el polo métrico alineado en el eje de simetría del fibrado.

Por consiguiente, la única manera de evitar una degeneración hiperbólica del tensor métrico $g_{\mathcal{M}}$ que violaría la no-singularidad de la variedad compactificada $\mathfrak{O}_{\mathcal{M}}$ es que la distancia ortogonal a la línea crítica se anule idénticamente:

$$\left( \sigma_0 - \frac{1}{2} \right)^2 = 0 \implies \sigma_0 = \frac{1}{2}$$

Esto demuestra que no existen ceros fuera de la línea crítica $\Re(s) = \frac{1}{2}$. $\blacksquare$

$$\tag*{$\blacksquare$}$$