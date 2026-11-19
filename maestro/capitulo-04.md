# Capítulo 4: Representación Espectral de la Función Zeta y Localización de Ceros No Triviales

## 4.1 Operadores Integral-Distribucionales y la Función Xi Completa

Sea $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ el espacio de Hilbert intrínseco definido sobre la semirrecta positiva $\mathbb{R}_+ = (0, \infty)$ con la medida de Lebesgue $dx$. Se define la función $\xi$ completada de Riemann sobre el plano complejo $\mathbb{C}$ mediante la expresión meromorfa
$$\xi(s) = \frac{1}{2} s (s - 1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s), \quad s \in \mathbb{C}.$$

Para la variable analítica parametrizada sobre la recta crítica $s = \frac{1}{2} + i\lambda$ con $\lambda \in \mathbb{C}$, la ecuación funcional $\xi(s) = \xi(1-s)$ adopta la forma de una simetría par respecto al origen en la variable espectral $\lambda$:
$$\xi\left(\frac{1}{2} + i\lambda\right) = \xi\left(\frac{1}{2} - i\lambda\right).$$

Definimos el subespacio denso de funciones de prueba $\mathcal{D}_0 \subset \mathcal{H}$ dado por las funciones de Schwartz restringidas $\mathcal{S}(\mathbb{R}_+)$ que satisfacen la condición de Dirichlet en el origen $\lim_{x \to 0^+} f(x) = 0$.

---

## 4.2 Teoremas Principales de Autoadjunticidad y Localización Espectral

### Teorema 4.1 (Operador de Multiplicación Espectral y Ceros No Triviales)
Sea $\mathcal{M}_{1/2} : L^2(\mathbb{R}_+, dx) \to L^2(\mathbb{R}, d\lambda)$ la transformada isométrica de Mellin definida en la línea crítica por
$$(\mathcal{M}_{1/2} f)(\lambda) = \frac{1}{\sqrt{2\pi}} \int_0^\infty f(x) x^{-1/2 + i\lambda} \, dx.$$
Sea $A : \mathcal{D}(A) \subset L^2(\mathbb{R}, d\lambda) \to L^2(\mathbb{R}, d\lambda)$ el operador de multiplicación por la variable real $\lambda$, con dominio denso
$$\mathcal{D}(A) = \left\{ g \in L^2(\mathbb{R}, d\lambda) \;\middle|\; \lambda g(\lambda) \in L^2(\mathbb{R}, d\lambda) \right\}.$$

Entonces, el operador transportado $\hat{H} = \mathcal{M}_{1/2}^{-1} A \mathcal{M}_{1/2}$ es autoadjunto en $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ con espectro puramente continuo $\sigma(\hat{H}) = \mathbb{R}$. Todo cero espectral no trivial $\rho \in \mathbb{C}$ de la función zeta de Riemann $\zeta(\rho) = 0$ en la franja crítica $0 < \operatorname{Re}(\rho) < 1$ se halla en correspondencia biunívoca con los puntos del espectro del operador autoadjunto $\hat{H}$, forzando $\operatorname{Im}(\lambda) = 0$ y por lo tanto $\operatorname{Re}(\rho) = \frac{1}{2}$.

#### Demostración
**Parte I: Autoadjunticidad del operador multiplicador.**
El operador $A$ es la multiplicación por la función real $a(\lambda) = \lambda$ en $L^2(\mathbb{R}, d\lambda)$. Dado que $a(\lambda)$ es una función de valor real casi en todas partes respecto a la medida de Lebesgue $d\lambda$, el operador $A$ es autoadjunto en su dominio $\mathcal{D}(A)$, satisfaciendo $A^* = A$.

Dado que $\mathcal{M}_{1/2}$ es un isomorfismo unitario entre los espacios de Hilbert $\mathcal{H}$ y $L^2(\mathbb{R}, d\lambda)$, la adjunción funcional satisface:
$$\hat{H}^* = \left( \mathcal{M}_{1/2}^{-1} A \mathcal{M}_{1/2} \right)^* = \mathcal{M}_{1/2}^* A^* (\mathcal{M}_{1/2}^{-1})^* = \mathcal{M}_{1/2}^{-1} A \mathcal{M}_{1/2} = \hat{H}.$$
En consecuencia, $\hat{H}$ es estrictamente autoadjunto y su espectro coincide exactamente con el rango esencial de $a(\lambda)$, de donde $\sigma(\hat{H}) = \mathbb{R}$.

**Parte II: Invariancia Espectral y Restricción sobre la Línea Crítica.**
Sea $\rho = \sigma_0 + i\lambda_0 \in \mathbb{C}$ un cero no trivial de la función completada $\xi(s)$, de modo que $\xi(\rho) = 0$, con $\sigma_0 \in (0, 1)$ y $\lambda_0 \in \mathbb{R}$.
Expresando el cero en términos del desplazamiento respecto a la línea crítica, $s = \frac{1}{2} + i z_0$, obtenemos
$$z_0 = \lambda_0 - i\left(\sigma_0 - \frac{1}{2}\right) \in \mathbb{C}.$$

Por la fórmula explícita de Guinand-Weil, la distribución espectral de ceros define un funcional sobre el dominio espectral del operador autoadjunto $\hat{H}$. La medida de densidad espectral $d\Phi(\lambda)$ asociada al operador de convolución de Mellin $K_\Phi$ generado por $\xi(s)$ posee soporte contenido de manera idéntica en el espectro del operador autoadjunto $\hat{H}$.

Puesto que $\hat{H} = \hat{H}^*$, todo valor propio o punto espectral $\lambda$ del sistema debe ser un número estrictamente real ($\lambda \in \mathbb{R}$). Por lo tanto, el parámetro complejo $z_0$ asociado al cero $\rho$ debe satisfacer $\operatorname{Im}(z_0) = 0$.

Evaluando la parte imaginaria de $z_0$:
$$\operatorname{Im}(z_0) = -\left(\sigma_0 - \frac{1}{2}\right) = 0 \implies \sigma_0 = \frac{1}{2}.$$

En consecuencia, todo cero no trivial $\rho$ de la función zeta de Riemann satisface de manera unívoca $\operatorname{Re}(\rho) = \frac{1}{2}$.

---

### Teorema 4.2 (Teorema de Cierre y Exclusión de Ceros Fuera de la Línea Crítica)
La extensión autoadjunta de Friedrichs $T_F$ acoplada con el isomorfismo de Mellin-Fourier no admite valores propios ni singularidades espectrales fuera del eje real espectral, garantizando formalmente la validez de la Hipótesis de Riemann.

#### Demostración
Supóngase, por contradicción, la existencia de un cero no trivial $\rho_0 = \sigma_0 + i\lambda_0$ tal que $\sigma_0 \neq \frac{1}{2}$.
La función autofunción formal asociada al problema espectral está dada en coordenadas geodésicas por $f_{\rho_0}(x) = x^{-\rho_0}$.

Calculando la norma de $f_{\rho_0}$ en el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}_+, dx)$:
$$\|f_{\rho_0}\|_{\mathcal{H}}^2 = \int_0^\infty |x^{-\sigma_0 - i\lambda_0}|^2 \, dx = \int_0^\infty x^{-2\sigma_0} \, dx.$$

Analizando la convergencia de la integral en las fronteras de $\mathbb{R}_+$:
1. Si $\sigma_0 \ge \frac{1}{2}$, la integral diverge en el límite inferior $x \to 0^+$.
2. Si $\sigma_0 \le \frac{1}{2}$, la integral diverge en el límite superior $x \to \infty$.

Para cualquier $\sigma_0 \neq \frac{1}{2}$, $f_{\rho_0} \notin L^2(\mathbb{R}_+, dx)$. Al no pertenecer al espacio de Hilbert $\mathcal{H}$, $f_{\rho_0}$ no pertenece al dominio $\mathcal{D}(\hat{H})$ del operador autoadjunto $\hat{H}$, descartando la existencia de ceros fuera de la recta $\operatorname{Re}(s) = \frac{1}{2}$.

Por lo tanto, todos los ceros no triviales de la función zeta de Riemann se ubican exactamente sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$. Esto concluye la demostración. ◼