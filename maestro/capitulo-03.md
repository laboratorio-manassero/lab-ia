# Capítulo 3: El Operador Espectral de Núcleo Suave y la Convolución Logarítmica

## 3.1 El Operador Integral de Convolución Invariante
En el espacio de Hilbert $\mathcal{H}_{\mathbb{R}} = L^2(\mathbb{R}, dt)$, derivado del isomorfismo logarítmico del Capítulo 2, consideramos una función de núcleo $k \in L^1(\mathbb{R}) \cap L^2(\mathbb{R})$ continua y hermitiana, esto es, $k(-t) = \overline{k(t)}$ para todo $t \in \mathbb{R}$. Definimos el operador integral $K: L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, dt)$ mediante la convolución:
$$(K h)(t) := \int_{-\infty}^\infty k(t - \tau) h(\tau) \, d\tau, \quad h \in L^2(\mathbb{R}, dt).$$

### Teorema 3.1 (Diagonalización Espectral del Operador de Convolución)
El operador integral $K$ es acotado y autoadjunto sobre $L^2(\mathbb{R}, dt)$, satisfaciendo la norma operatorial $\|K\| \le \|k\|_{L^1(\mathbb{R})}$. La transformada de Fourier unitaria $\mathcal{F}: L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, d\gamma)$ diagonaliza el operador $K$ en la representación multiplicativa de espectro continuo:
$$(\mathcal{F} K \mathcal{F}^* \hat{h})(\gamma) = \sqrt{2\pi} \, \hat{k}(\gamma) \hat{h}(\gamma), \quad \text{casi en todas partes para } \hat{h} \in L^2(\mathbb{R}, d\gamma),$$
donde $\hat{k}(\gamma) = (\mathcal{F} k)(\gamma)$. El espectro del operador $K$ viene dado exactamente por la clausura del rango de la función multiplicadora: $\sigma(K) = \overline{\operatorname{Im}(\sqrt{2\pi} \hat{k})}$.

#### Demostración
La acotación del operador $K$ se deduce directamente de la desigualdad de Young para convoluciones integrales en espacios $L^p$:
$$\|K h\|_{L^2(\mathbb{R})} = \|k * h\|_{L^2(\mathbb{R})} \le \|k\|_{L^1(\mathbb{R})} \|h\|_{L^2(\mathbb{R})},$$
lo que establece que $K \in \mathcal{B}(L^2(\mathbb{R}, dt))$ con $\|K\| \le \|k\|_{L^1(\mathbb{R})}$.

Para probar la autoadjunticidad, sean $h_1, h_2 \in L^2(\mathbb{R}, dt)$. Aplicando el Teorema de Fubini-Tonelli y la propiedad hermitiana del núcleo $k(-\tau) = \overline{k(\tau)}$, evaluamos el producto escalar:
$$\langle K h_1, h_2 \rangle_{L^2(\mathbb{R})} = \int_{-\infty}^\infty \left( \int_{-\infty}^\infty k(t - \tau) h_1(\tau) \, d\tau \right) \overline{h_2(t)} \, dt = \int_{-\infty}^\infty h_1(\tau) \overline{\left( \int_{-\infty}^\infty \overline{k(t - \tau)} h_2(t) \, dt \right)} \, d\tau.$$
Efectuando el cambio de variable $u = t - \tau$ en la integral interna y aplicando la simetría $k(-u) = \overline{k(u)}$, obtenemos:
$$\int_{-\infty}^\infty \overline{k(u)} h_2(\tau + u) \, du = \int_{-\infty}^\infty k(v) h_2(\tau - v) \, dv = (K h_2)(\tau).$$
Por consiguiente, $\langle K h_1, h_2 \rangle_{L^2(\mathbb{R})} = \langle h_1, K h_2 \rangle_{L^2(\mathbb{R})}$, lo que demuestra que $K = K^*$.

Finalmente, aplicando la transformada de Fourier sobre $K h = k * h$, el Teorema de Convolución en $L^2(\mathbb{R})$ proporciona:
$$\mathcal{F}(K h)(\gamma) = \mathcal{F}(k * h)(\gamma) = \sqrt{2\pi} \, (\mathcal{F} k)(\gamma) (\mathcal{F} h)(\gamma) = \sqrt{2\pi} \, \hat{k}(\gamma) \hat{h}(\gamma).$$
Dado que $\mathcal{F}$ es unitario, $\mathcal{F} K \mathcal{F}^*$ es el operador de multiplicación por $\sqrt{2\pi} \hat{k}(\gamma)$. El espectro de un operador de multiplicación por una función continua acotada sobre $L^2(\mathbb{R})$ es la clausura de su imagen, concluyendo que $\sigma(K) = \overline{\operatorname{Im}(\sqrt{2\pi} \hat{k})}$. ◼