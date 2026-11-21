# Capítulo 6: Extensión Espectral Autoadjunta y Perturbación de Kato-Rellich

## 6.1 El Operador Perturbado $H_\theta$ sobre el Espacio Dual de Mellin
A partir de la compacidad del operador integral $\mathcal{K}_\theta$ establecida en el Capítulo 5, construimos la perturbación autoadjunta del generador infinitesimal de dilaciones $H$ en el espacio de Hilbert $L^2(J, dx)$.

### Definición 6.1 (Operador Perturbado de Dilación-Theta $H_\theta$)
Sea $H = -i\left(x \frac{d}{dx} + \frac{1}{2}\right)$ el operador autoadjunto de dilación en $L^2(J, dx)$ con dominio $\mathcal{D}(H) \subset L^2(J, dx)$ y espectro continuo $\sigma(H) = \mathbb{R}$. Definimos el operador perturbado $H_\theta$ con dominio $\mathcal{D}(H_\theta) = \mathcal{D}(H)$ mediante la suma de operadores
$$H_\theta = H + \mathcal{K}_\theta^* \mathcal{K}_\theta,$$
donde $\mathcal{K}_\theta^*$ denota el operador adjunto de Hilbert-Schmidt del operador integral $\mathcal{K}_\theta$ sobre $L^2(J, dx)$.

---

## 6.2 Conservación de Autoadjunticidad y Espectro Real
Demostramos que la perturbación acotada dada por la forma cuadrática del núcleo theta preserva rigurosamente la autoadjunticidad del operador diferencial subyacente.

### Teorema 6.1 (Autoadjunticidad del Operador $H_\theta$ vía Kato-Rellich)
El operador perturbado $H_\theta = H + \mathcal{K}_\theta^* \mathcal{K}_\theta$ es autoadjunto en el espacio de Hilbert $L^2(J, dx)$ sobre el dominio no alterado $\mathcal{D}(H_\theta) = \mathcal{D}(H)$. En consecuencia, su espectro satisface la inclusión rigurosa $\sigma(H_\theta) \subset \mathbb{R}$.

#### Demostración
Dado que el operador integral $\mathcal{K}_\theta$ pertenece a la clase de Hilbert-Schmidt sobre $L^2(J, dx)$ en virtud del Teorema 5.1, su adjunto $\mathcal{K}_\theta^*$ es igualmente compacto. Por lo tanto, el producto de operadores $\mathcal{V} = \mathcal{K}_\theta^* \mathcal{K}_\theta$ es un operador lineal acotado, autoadjunto y de clase traza en $L^2(J, dx)$, cuya norma de operador satisface la cota
$$\|\mathcal{V}\| = \|\mathcal{K}_\theta^* \mathcal{K}_\theta\| \le \|\mathcal{K}_\theta\|_{\text{HS}}^2 < \infty.$$
Para cualquier elemento $f \in \mathcal{D}(H)$, la acotación de $\mathcal{V}$ en la norma de Hilbert $L^2(J, dx)$ implica directamente la condición de acotación relativa de Kato:
$$\|\mathcal{V} f\|_{L^2(J)} \le \|\mathcal{V}\| \|f\|_{L^2(J)} \le a \|H f\|_{L^2(J)} + b \|f\|_{L^2(J)},$$
donde las constantes reales de perturbación toman los valores $a = 0 < 1$ y $b = \|\mathcal{V}\| < \infty$.
Por consiguiente, aplicando el Teorema de Kato-Rellich para perturbaciones acotadas simétricas de operadores autoadjuntos no acotados, se concluye que $H_\theta = H + \mathcal{V}$ es estrictamente autoadjunto en $\mathcal{D}(H)$. Finalmente, el Teorema Espectral garantiza que $\sigma(H_\theta) \subset \mathbb{R}$. ◼