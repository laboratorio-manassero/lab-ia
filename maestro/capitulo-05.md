# Capítulo 5: Caracterización Espectral del Núcleo y Ceros en la Línea Crítica

## 5.1 Operador de Reducción y Subespacios Locales
Sea $\mathcal{H} = L^2(\mathbb{R}, d\gamma)$ el espacio de Hilbert espectral y sea $K = K^*: \mathcal{D}(K) \to \mathcal{H}$ el operador de multiplicación por la función real $\Phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right)$ consolidado en el Capítulo 4. Para cada conjunto boreliano $E \subset \mathbb{R}$, denotamos por $P_E = \chi_E(K)$ la proyección ortogonal asociada a la medida espectral de $K$, definida por la multiplicación por la función indicadora $\chi_E$.

### Teorema 5.1 (Equivalencia Espectral de los Ceros Críticos)
Un punto $\gamma_0 \in \mathbb{R}$ satisface $\xi\left(\frac{1}{2} + i\gamma_0\right) = 0$ si y solo si el valor $0 \in \mathbb{R}$ pertenece al espectro del operador restringido $K|_{P_U \mathcal{H}}$ para todo entorno abierto $U \subset \mathbb{R}$ que contiene a $\gamma_0$.

#### Demostración
Supongamos en primer lugar que $\xi\left(\frac{1}{2} + i\gamma_0\right) = 0$, lo que implica $\Phi(\gamma_0) = 0$. Puesto que $\Phi: \mathbb{R} \to \mathbb{R}$ es una función entera analítica y, por ende, continua sobre $\mathbb{R}$, dado cualquier $\epsilon > 0$ y cualquier entorno abierto $U = (\gamma_0 - \delta, \gamma_0 + \delta)$ con $\delta > 0$, existe una vecindad $V_\epsilon \subset U$ de medida de Lebesgue positiva $\mu(V_\epsilon) > 0$ tal que $|\Phi(\gamma)| < \epsilon$ para todo $\gamma \in V_\epsilon$.

Definimos la función de prueba $f_\epsilon(\gamma) = \frac{1}{\sqrt{\mu(V_\epsilon)}} \chi_{V_\epsilon}(\gamma) \in \mathcal{H}$, la cual satisface $\|f_\epsilon\|_{\mathcal{H}} = 1$ y $P_U f_\epsilon = f_\epsilon$. Calculando la norma de la imagen bajo el operador $K$:
$$\|K f_\epsilon\|_{\mathcal{H}}^2 = \int_{\mathbb{R}} |\Phi(\gamma)|^2 |f_\epsilon(\gamma)|^2 \, d\gamma = \frac{1}{\mu(V_\epsilon)} \int_{V_\epsilon} |\Phi(\gamma)|^2 \, d\gamma < \epsilon^2.$$
Por consiguiente, $\|K f_\epsilon\|_{\mathcal{H}} < \epsilon$. Al existir una sucesión de Weyl $\{f_{1/n}\}_{n=1}^\infty \subset P_U \mathcal{H}$ con $\|f_{1/n}\|_{\mathcal{H}} = 1$ tal que $\lim_{n \to \infty} \|K f_{1/n}\|_{\mathcal{H}} = 0$, el Criterio de Weyl para operadores autoadjuntos establece rigurosamente que $0 \in \sigma(K|_{P_U \mathcal{H}})$.

Recíprocamente, si $0 \in \sigma(K|_{P_U \mathcal{H}})$ para todo entorno abierto $U$ de $\gamma_0$, la teoría espectral de multiplicadores continuos garantiza que $0$ pertenece a la clausura esencial de la imagen de $\Phi$ restringida a $U$. Por continuidad de la función $\Phi$ en el punto $\gamma_0$, se deduce necesariamente que $\Phi(\gamma_0) = \xi\left(\frac{1}{2} + i\gamma_0\right) = 0$.

De este modo, se establece la equivalencia exacta entre la existencia de ceros de la función $\xi$ sobre la línea crítica $\operatorname{Re}(s) = 1/2$ y la estructura del espectro local del operador autoadjunto $K$. ◼