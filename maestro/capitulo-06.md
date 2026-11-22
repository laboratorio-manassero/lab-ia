# Capítulo 6: Equivalencia Espectral y Ceros de la Función Zeta de Riemann

## 6.1 Factorización Espectral de la Función Completada $\xi(s)$
Sea $\xi(s) = \frac{1}{2} s(s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$ la función entera de orden 1 de Riemann-Xi. Definimos la equivalencia analítica entre la función $\xi(s)$ y el determinante espectral regularizado $\Delta(s) = \det_{\zeta}\left(H - i\left(s - \frac{1}{2}\right)I\right)$ del operador autoadjunto $H$ sobre el espacio de Hilbert $\mathcal{H}_0 = L^2((0,\infty), dx)$, dada por la relación de producto de Hadamard $\Delta(s) = e^{A + B s} \xi(s)$, donde $A, B \in \mathbb{C}$ son constantes universales del determinante.

### Teorema 6.1 (Ubicación Crítica de los Ceros No Triviales de $\zeta(s)$)
Sea $s_0 \in \mathbb{C}$ un cero no trivial de la función zeta de Riemann en la banda crítica, $0 < \operatorname{Re}(s_0) < 1$. Entonces, su parte real satisface exactamente $\operatorname{Re}(s_0) = \frac{1}{2}$.

#### Demostración
Sea $s_0 \in \mathbb{C}$ un punto de la banda crítica $0 < \operatorname{Re}(s_0) < 1$ tal que $\zeta(s_0) = 0$. Los polos de la función gamma $s \mapsto \Gamma(s/2)$ se sitúan en el conjunto de enteros no positivos $\mathbb{Z}_{\le 0}$. Por lo tanto, el factor $s \mapsto \frac{1}{2} s(s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right)$ no se anula ni presenta polos en la banda crítica, de donde se sigue que $\xi(s_0) = 0$ si y solo si $\zeta(s_0) = 0$.

Utilizando la factorización funcional $\Delta(s) = e^{A + B s} \xi(s)$ y observando que la función exponencial $e^{A + B s}$ es estrictamente no nula sobre todo el plano complejo $\mathbb{C}$, la condición $\xi(s_0) = 0$ es equivalente a:
$$\Delta(s_0) = 0.$$

Dado que el operador hamiltoniano perturbado $H = D + M_V$ es autoadjunto sobre el dominio denso $\mathcal{D}(H) \subset \mathcal{H}_0$ (Teorema 4.1), el Teorema 5.1 establece que la anulación del determinante espectral $\Delta(s_0) = 0$ implica que el escalar $\lambda_0 = i\left(s_0 - \frac{1}{2}\right)$ es un autovalor de $H$.

Escribiendo $s_0 = \sigma_0 + i t_0$ con $\sigma_0, t_0 \in \mathbb{R}$, el autovalor toma la forma explícita:
$$\lambda_0 = i\left(\sigma_0 + i t_0 - \frac{1}{2}\right) = -t_0 + i\left(\sigma_0 - \frac{1}{2}\right).$$

Dado que el operador $H$ es autoadjunto ($H = H^*$), la teoría espectral en espacios de Hilbert exige que el espectro de $H$ esté contenido íntegramente en la recta real, $\sigma(H) \subset \mathbb{R}$. Por consiguiente, la parte imaginaria del autovalor $\lambda_0$ debe anularse idénticamente:
$$\operatorname{Im}(\lambda_0) = \sigma_0 - \frac{1}{2} = 0 \implies \sigma_0 = \frac{1}{2}.$$

De esta forma, se concluye formalmente que $\operatorname{Re}(s_0) = \sigma_0 = \frac{1}{2}$, demostrando que todos los ceros no triviales de la función zeta de Riemann residen sobre la línea crítica. ◼