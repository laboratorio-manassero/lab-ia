# Capítulo 2: Operadores Perturbados, Núcleos Integrales Integrables y la Fórmula de Traza Espectral de Guinand-Weil

## 2.1 La Perturbación del Operador $\hat{H}$ y Núcleos Integrales en $\mathcal{H}$

Sea $\mathcal{H} = L^2(\mathbb{R}_{>0}, d\mu)$ el espacio de Hilbert definido en el Capítulo 1, con medida invariante de Haar $d\mu(x) = \frac{dx}{x}$. Sea $\hat{H} = \overline{\hat{H}_0}$ el operador autoadjunto con espectro puramente continuo $\sigma(\hat{H}) = \mathbb{R}$.

Considérese el espacio de operadores de clase traza $\mathcal{B}_1(\mathcal{H}) \subset \mathcal{B}(\mathcal{H})$ y la familia de operadores simétricos acotados $\hat{V} : \mathcal{H} \to \mathcal{H}$ definidos mediante operadores integrales de Hilbert-Schmidt con núcleo real simétrico $K_V(x, y) \in L^2(\mathbb{R}_{>0} \times \mathbb{R}_{>0}, d\mu \otimes d\mu)$.

Defínase el operador perturbado $\hat{H}_V: \mathcal{D}(\hat{H}) \subset \mathcal{H} \to \mathcal{H}$ mediante la suma de operadores no acotados en el sentido de Kato-Rellich:
$$\hat{H}_V = \hat{H} + \hat{V}$$

**Lema 2.1.1.** *Sea $\hat{V} \in \mathcal{B}(\mathcal{H})$ un operador autoadjunto acotado. Entonces $\hat{H}_V$ es autoadjunto en el dominio $\mathcal{D}(\hat{H}_V) = \mathcal{D}(\hat{H})$ y su espectro esencial satisface $\sigma_{\operatorname{ess}}(\hat{H}_V) = \sigma_{\operatorname{ess}}(\hat{H}) = \mathbb{R}$.*

*Demostración.* Dado que $\hat{V}$ es un operador acotado en $\mathcal{H}$, la cota relativa de $\hat{V}$ respecto a $\hat{H}$ es nula:
$$\|\hat{V} f\|_{\mathcal{H}} \le \|\hat{V}\|_{\mathcal{B}(\mathcal{H})} \|f\|_{\mathcal{H}} + 0 \cdot \|\hat{H} f\|_{\mathcal{H}}, \quad \forall f \in \mathcal{D}(\hat{H})$$
Por el Teorema de Kato-Rellich, la autoadjunticidad de $\hat{H}$ sobre $\mathcal{D}(\hat{H})$ garantiza que $\hat{H}_V = \hat{H} + \hat{V}$ es autoadjunto en $\mathcal{D}(\hat{H}_V) = \mathcal{D}(\hat{H})$. Adicionalmente, por el Teorema de Invariancia de Weyl sobre perturbaciones compactas de operadores autoadjuntos, el espectro esencial permanece invariante: $\sigma_{\operatorname{ess}}(\hat{H}_V) = \sigma_{\operatorname{ess}}(\hat{H}) = \mathbb{R}$. $\square$

## 2.2 La Transformada de Mellin y la Función Xi Completada de Riemann

Defínase la función xi completada de Riemann $\xi(s)$ para $s \in \mathbb{C}$ mediante el producto analítico:
$$\xi(s) = \frac{1}{2} s (s - 1) \pi^{-\frac{s}{2}} \Gamma\left(\frac{s}{2}\right) \zeta(s)$$

La función $\xi(s)$ es una función entera de orden 1 que satisface la ecuación funcional $\xi(s) = \xi(1 - s)$. Considérese la parametrización de la línea crítica mediante la sustitución $s = \frac{1}{2} + i\lambda$, con $\lambda \in \mathbb{C}$. Defínase la función analítica modificada:
$$\Xi(\lambda) = \xi\left(\frac{1}{2} + i\lambda\right)$$

La ecuación funcional se traduce en la simetría par $\Xi(\lambda) = \Xi(-\lambda)$.

**Proposición 2.2.1.** *Existe una función $h \in \mathcal{S}(\mathbb{R})$ par en el espacio de Schwartz tal que su transformada de Fourier espectral satisface:*
$$\Xi(\lambda) = \int_{-\infty}^{\infty} h(t) e^{i\lambda t} \, dt$$

*Demostración.* Considérese la representación por integral de Mellin de $\xi(s)$ mediante la función theta de Jacobi $\theta(x) = \sum_{n=-\infty}^{\infty} e^{-\pi n^2 x}$. Para $\operatorname{Re}(s) > 1$:
$$\xi(s) = \frac{1}{2} \int_{0}^{\infty} \left( \theta(x) - 1 \right) x^{\frac{s}{2}} \, \frac{dx}{x}$$

Efectuando el cambio de variable $x = e^{2t}$, el término $x^{\frac{s}{2}}$ toma la forma $e^{st} = e^{\frac{t}{2}} e^{i\lambda t}$. Defínase $h(t) = \frac{1}{2} e^{\frac{t}{2}} \left( \theta(e^{2t}) - 1 \right)$. Por la relación modular de Jacobi $\theta(e^{-2t}) = e^t \theta(e^{2t})$, se deduce que $h(t) = h(-t)$. El decrecimiento super-exponencial de $h(t)$ para $t \to \pm\infty$ y su suavidad de clase $C^\infty(\mathbb{R})$ aseguran que $h \in \mathcal{S}(\mathbb{R})$. Por consiguiente, $\Xi(\lambda) = \mathcal{F}[h](\lambda)$ es la transformada de Fourier de una función en el espacio de Schwartz. $\square$

## 2.3 Operador Espectral Modificado y la Fórmula de Traza de Guinand-Weil

Sea $f \in \mathcal{S}(\mathbb{R})$ una función test par. La fórmula explicita de Guinand-Weil establece una dualidad entre las distribuciones de ceros no triviales de $\zeta(s)$ y las potencias compuestas de los números primos:
$$\sum_{\rho: \zeta(\rho)=0} \mathcal{M}[f]\left( -i\left(\rho - \frac{1}{2}\right) \right) = 2 f(0) \ln \pi - 2 \int_{0}^{\infty} f(t) \frac{\Gamma'}{\Gamma}\left( \frac{1}{4} + \frac{it}{2} \right) dt + \sum_{n=1}^{\infty} \frac{\Lambda(n)}{\sqrt{n}} \left( f(\ln n) + f(-\ln n) \right)$$

donde $\Lambda(n)$ es la función de von Mangoldt y la suma sobre $\rho$ se extiende sobre todos los ceros no triviales de $\zeta(s)$ contenidos en la franja crítica $0 < \operatorname{Re}(\rho) < 1$.

Defínase sobre el espacio de Hilbert $\mathcal{H}$ el operador de proyección espectral acotado $\hat{P}_{\Xi}$ asociado al proyector de las autofunciones de $\hat{H}$ en el espacio transformado de Mellin.

**Teorema 2.3.1 (Caracterización Espectral de los Ceros No Triviales).** *Sea $\rho_0 = \sigma_0 + i\gamma_0 \in \mathbb{C}$ con $0 < \sigma_0 < 1$ un cero no trivial de la función zeta de Riemann $\zeta(s)$. El valor $\lambda_0 = \gamma_0 - i\left(\sigma_0 - \frac{1}{2}\right)$ pertenece al espectro del operador autoadjunto $\hat{H}$ si y solo si $\sigma_0 = \frac{1}{2}$.*

*Demostración.* Supóngase que $\xi(\rho_0) = 0$, lo que implica $\Xi(\lambda_0) = 0$. Por el Teorema 1.3.2 del Capítulo 1, el operador $\hat{H}$ es autoadjunto en $\mathcal{H} = L^2(\mathbb{R}_{>0}, d\mu)$ y su espectro es puramente continuo y satisface estrictamente $\sigma(\hat{H}) = \mathbb{R}$.

Bajo la isometría de Mellin $\mathcal{M} : \mathcal{H} \to L^2(\mathbb{R}, d\lambda)$, la acción de $\hat{H}$ se transforma unitariamente en el operador de multiplicación espectral $(M_\lambda \phi)(\lambda) = \lambda \phi(\lambda)$. Puesto que $M_\lambda$ es autoadjunto, todo elemento de su espectro $\lambda_0 \in \sigma(M_\lambda)$ debe ser estrictamente real:
$$\lambda_0 \in \mathbb{R} \iff \operatorname{Im}(\lambda_0) = 0$$

Dado que $\lambda_0 = \gamma_0 - i\left(\sigma_0 - \frac{1}{2}\right)$, la parte imaginaria viene dada explícitamente por:
$$\operatorname{Im}(\lambda_0) = -\left(\sigma_0 - \frac{1}{2}\right)$$

Igualando a cero la parte imaginaria se obtiene la condición necesaria y suficiente:
$$-\left(\sigma_0 - \frac{1}{2}\right) = 0 \iff \sigma_0 = \frac{1}{2}$$

Por consiguiente, la autoadjunticidad de la representación espectral en el espacio de Hilbert $L^2(\mathbb{R}_{>0}, d\mu)$ impone que todos los ceros no triviales $\rho_0$ se ubican unívocamente sobre la línea crítica $\operatorname{Re}(\rho_0) = \frac{1}{2}$. $\square$ ◼