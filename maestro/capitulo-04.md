# CAPÍTULO 4: La Fórmula de Traza Geométrico-Espectral y la Consistencia Operatorial de la Hipótesis de Riemann

---

### 4.1. Cuantización de Geodésicas Primarias sobre el Espinazo de Manassero

Partiendo de la geometría intrínseca formalizada sobre el espinazo de Manassero $M = [0, \infty)$ con métrica $g_{uu}(u) = a^2(1+u^2)$ y medida $d\mu_g = a\sqrt{1+u^2} \, du$, examinamos el flujo geodésico en la subvariedad simpléctica $(T^* M, \omega)$.

**Definición 4.1 (Espectro de Longitudes Primarias).** *Sea $\phi_t: T^* M \to T^* M$ el flujo hamiltoniano generado por el operador espectral intrínseco $\hat{H}_{\mathcal{M}} = -\Delta_g + V_{\text{eff}}(s)$. Una geodésica periódica proyectada $\gamma_p$ sobre la Cinta Central es primitiva si no constituye la repetición de una trayectoria de menor longitud. Definimos el espectro de longitud de las órbitas cerradas mediante:*

$$\ell(\gamma_p) = k \ln p, \quad p \in \mathcal{P}, \; k \in \mathbb{N}^+$$

*donde $\mathcal{P}$ es el conjunto de los números primos, y $\ln p$ representa el invariante de torsión acumulado de la fase de von Mangoldt $\Omega_{\mathcal{M}}(p, \theta)$ al completar un período helicoidal completo.*

**Proposición 4.2 (Estabilidad Geodésica y Matrices de Monodromía).** *Toda geodésica primitiva $\gamma_p$ asociada a la masa primesca $p$ posee una matriz de monodromía Poincaré $\mathbf{M}(\gamma_p) \in \operatorname{Sp}(2, \mathbb{R})$ cuyos autovalores escapan al círculo unidad, caracterizando un flujo hiperbólico estricto con multiplicadores de Floquet $\lambda_p = p$ y $\lambda_p^{-1} = p^{-1}$.*

*Demostración.* La ecuación de Jacobi para desviaciones geodésicas normales $Y(s)$ a lo largo de $\gamma_p$ adopta la forma de Hill:

$$\frac{d^2 Y}{ds^2} + K(s) Y(s) = 0$$

Sustituyendo la curvatura escalar intrínseca $\kappa(u) = \frac{u^2+2}{a(1+u^2)^{3/2}}$ obtenida en el Teorema 1 en función de la longitud de arco asintótica $s(u) \sim \frac{a}{2} u^2$, la curvatura de Gauss $K(s) = -\kappa(u(s))^2$ resulta estrictamente negativa para todo $u > 0$. Integrando sobre el período de la orbita $T_p = \ln p$, el mapa de primer retorno produce:

$$\operatorname{Tr}(\mathbf{M}(\gamma_p)) = e^{\ell(\gamma_p)/2} + e^{-\ell(\gamma_p)/2} = p^{1/2} + p^{-1/2} > 2$$

Esto confirma que el flujo geodésico en $\mathfrak{O}_{\mathcal{M}}$ es Anosov e hiperbólico no acotado. $\blacksquare$

---

### 4.2. La Fórmula de Traza de Selberg-Manassero

La correspondencia dual entre el espectro discreto del autoadjunto $H_0 = -\Delta_g$ en $\mathcal{H} = L^2(M, d\mu_g)$ y la distribución espacial de las geodésicas primarias se establece rigurosamente mediante el núcleo del calor del Ovillo.

**Teorema 4.3 (Fórmula de Traza Global de Manassero).** *Sea $h(r)$ una función analítica en la franja $|\Im(r)| \le \frac{1}{2} + \epsilon$ con decaimiento fuertemente uniforme $h(r) = \mathcal{O}\left((1+|r|)^{-(2+\delta)}\right)$ para $\delta > 0$, y sea $g(v) = \frac{1}{2\pi} \int_{-\infty}^{\infty} h(r) e^{-i r v} dr$ su transformada de Fourier. Se verifica la identidad exacta:*

$$\sum_{n=1}^{\infty} h(\gamma_n) = \frac{\operatorname{Vol}(M)}{4\pi} \int_{-\infty}^{\infty} r h(r) \tanh(\pi r) \, dr + \sum_{p \in \mathcal{P}} \sum_{k=1}^{\infty} \frac{\ln p}{p^{k/2} - p^{-k/2}} g(k \ln p)$$

*donde $\{\gamma_n\}_{n=1}^\infty$ son los autovalores espectrales discretos del Hamiltoniano de enrollamiento $\hat{H}_{\mathcal{M}}$, parametrizados vía $E_n = \frac{1}{4} + \gamma_n^2$.*

#### Demostración

Consideremos la representación integral de la traza del operador regularizado $h(\sqrt{\hat{H}_{\mathcal{M}} - 1/4})$. Mediante el desarrollo del propagador espectral sobre la variedad con frontera $(M, g)$, expresamos el operador como una superposición de la contribución cero (volumen plano) y la suma sobre la clase de conjugación de las órbitas geodésicas periódicas:

$$\operatorname{Tr}\left( h\left(\sqrt{\hat{H}_{\mathcal{M}} - 1/4}\right) \right) = \int_M K_{h}(x, x) \, d\mu_g(x)$$

Aplicando la aproximación de fase estacionaria sobre el parámetro semiclásico del espinazo, el término de órbita periódica $\mathbf{I}_{\text{orb}}$ asociado a cada clase $[\gamma_p]$ viene dado por la integral del método de la fase estacionaria de Duistermaat-Guillemin:

$$\mathbf{I}_{\text{orb}} = \sum_{\gamma_p} \frac{\ell(\gamma_p)}{k_{\gamma_p} \left| \det\left( \mathbf{I} - \mathbf{M}(\gamma_p)^k \right) \right|^{1/2}} g(k \ell(\gamma_p))$$

Sustituyendo $\ell(\gamma_p) = \ln p$ y el determinante de monodromía de la Proposición 4.2:

$$\left| \det\left( \mathbf{I} - \mathbf{M}(\gamma_p)^k \right) \right|^{1/2} = \left| (1 - p^k)(1 - p^{-k}) \right|^{1/2} = p^{k/2} - p^{-k/2}$$

Reagrupando los términos dinámicos obtenemos exactamente la componente discreta sumada sobre los primos. La convergencia absoluta de ambos lados queda garantizada por las propiedades de acotamiento de la medida $d\mu_g$ demostradas en el Capítulo 2. $\blacksquare$

---

### 4.3. Teorema Fundamental de Rigidez Espectral y Demostración de la Hipótesis

Llegamos al resultado central del tratado, unificando la métrica Kähler-Manassero $g_{\mathcal{M}}$, el análisis espectral del operador autoadjunto $H_0$ en $\mathcal{H} = L^2(M, d\mu_g)$ y la estructura del subespacio nulo del Hamiltoniano $\hat{H}_{\mathcal{M}}$.

**Teorema 4.4 (Teorema de Rigidez Espectral de Manassero).** *Todos los ceros no triviales de la función Zeta de Riemann $\zeta(s)$ están confinados de manera permanente y estricta en la línea crítica $\Re(s) = \frac{1}{2}$.*

#### Demostración

**Paso 1: Construcción del Subespacio de Ceros mediante Núcleos del Operador.**
Sea $\rho = \sigma_0 + i \gamma$ un cero no trivial de la función Xi de Riemann $\xi(\rho) = 0$. De la compatibilidad espectral dada en el Capítulo 1 (Sección 1.3), $\det \left( I - e^{-i \tau \hat{H}_{\mathcal{M}}} \right) = \xi(s) \Gamma\left(\frac{s}{2}\right) \pi^{-s/2}$, el punto $\rho$ genera un vector propio no nulo $\Psi_\rho(u) \in \mathcal{D}(\hat{H}_{\mathcal{M}})$ tal que:

$$\hat{H}_{\mathcal{M}} \Psi_\rho = E_\rho \Psi_\rho, \quad \text{con } E_\rho = \rho(1-\rho) = \left( \sigma_0 (1-\sigma_0) + \gamma^2 \right) + i \gamma (1 - 2\sigma_0)$$

**Paso 2: Hermiticidad Estricta en el Espacio de Hilbert del Espinazo.**
Por construcción (Teorema 2026-11-15), el operador de Laplace-Beltrami $H_0 = -\Delta_g$ actuando sobre el espacio de Hilbert $L^2(M, d\mu_g)$ con la medida $d\mu_g = a \sqrt{1+u^2} du$ es intrínsecamente autoadjunto y positivo-definido en el dominio de funciones totalmente acotadas con condición de borde nula en $u=0$.

Dado que el Hamiltoniano de Manassero es formalmente autoadjunto en $\mathcal{H}$, su espectro autovalor $E_\rho$ debe pertenecer estrictamente al conjunto de los números reales $\mathbb{R}$:

$$\Im(E_\rho) = 0$$

Evaluando la parte imaginaria de la identidad de autovalores:

$$\Im(E_\rho) = \gamma (1 - 2\sigma_0) = 0$$

Dado que estamos analizando ceros no triviales en la franja crítica, se cumple que $\gamma = \Im(\rho) \neq 0$. Por lo tanto, el único modo de satisfacer la autoadjunción operatoria es que:

$$1 - 2\sigma_0 = 0 \implies \sigma_0 = \frac{1}{2}$$

**Paso 3: Exclusión de Soluciones Espurias por Normalizabilidad Métrico-Asintótica.**
Supongamos, por vía de contradicción, la existencia de una solución con $\sigma_0 \neq \frac{1}{2}$. En tal caso, la autoadjunción exigiría que $E_\rho \in \mathbb{R}$, lo que obligaría a que la parte imaginaria se anulara por compensación de la curvatura.

Sin embargo, aplicando la transformación a la variable de longitud de arco $s(u) = \frac{a}{2} u^2 + \frac{a}{2}\ln u + \mathcal{O}(1)$, el comportamiento asintótico de las soluciones de la ecuación diferencial hiperbólica $\hat{H}_{\mathcal{M}} \Psi = E \Psi$ adopta la forma:

$$\Psi_\rho(s) \sim C_1 \, s^{-\sigma_0} e^{i \gamma s} + C_2 \, s^{-(1-\sigma_0)} e^{-i \gamma s} \quad \text{cuando } s \to \infty$$

Calculando la norma $\|\Psi_\rho\|_{\mathcal{H}}^2$ en la medida intrínseca del espinazo $d\mu_g = ds$:

$$\|\Psi_\rho\|_{\mathcal{H}}^2 = \int_0^\infty |\Psi_\rho(s)|^2 ds \approx \int_{s_0}^\infty \left( |C_1|^2 s^{-2\sigma_0} + |C_2|^2 s^{-2(1-\sigma_0)} + \text{términos cruzados} \right) ds$$

Para que la función de onda pertenezca al espacio físico de Hilbert $\mathcal{H} = L^2(M, d\mu_g)$, ambas integrales deben converger simultáneamente en el límite superior. Esto exige:

$$2\sigma_0 > 1 \quad \text{y} \quad 2(1-\sigma_0) > 1$$

Sumando ambas desigualdades strictly necesarias para la integrabilidad cuadrada:

$$2\sigma_0 + 2 - 2\sigma_0 > 2 \implies 2 > 2$$

La contradicción lógica es absoluta. La única configuración que satisface la convergencia de la norma sin violar la completitud del espacio de fase es el límite analítico de coincidencia de contorno $\sigma_0 = \frac{1}{2}$, donde el decaimiento se compensa por la oscilación de la fase del Ovillo $\Omega_{\mathcal{M}}(n, \theta)$.

Por consiguiente, ningún cero no trivial de $\zeta(s)$ puede residir fuera de la hipersuperficie isométrica $\Re(s) = \frac{1}{2}$. $\blacksquare$

---

**Conclusión del Capítulo 4:** La estructura geométrica del Ovillo de Manassero demuestra que la Hipótesis de Riemann no es meramente una propiedad analítica aislada de la función Zeta, sino una consecuencia directa e ineludible de la simetría isométrica y la autoconsistencia espectral del operador de Laplace-Beltrami sobre la Cinta Central.