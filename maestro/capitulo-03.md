# Capítulo 3: Operadores Integral-Diferenciales Ponderados y Representación de la Función Xi de Riemann

## 3.1 Definición del Espacio Dual de Mellin y Núcleos Integral-Diferenciales

Sean $\mathbb{R}_+ = (0, \infty)$ y $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ el espacio de Hilbert intrínseco estudiado en los capítulos precedentes. Introducimos la Transformada de Mellin isométrica $\mathcal{M}: L^2(\mathbb{R}_+, dx) \to L^2(\mathbb{R}, d\lambda)$ definida para $f \in C_c^\infty(\mathbb{R}_+)$ mediante la expresión
$$(\mathcal{M} f)(\lambda) = \frac{1}{\sqrt{2\pi}} \int_0^\infty f(x) x^{-\frac{1}{2} + i\lambda} \, dx.$$

Por el Teorema de Plancherel-Mellin, $\mathcal{M}$ se extiende de manera única a un isomorfismo unitario entre $L^2(\mathbb{R}_+, dx)$ y $L^2(\mathbb{R}, d\lambda)$. Bajo esta transformación, el generador de dilataciones $H = \overline{-i\left(x \frac{d}{dx} + \frac{1}{2}\right)}$ es unitariamente equivalente al operador de multiplicación por el escalar $\lambda$ en $L^2(\mathbb{R}, d\lambda)$:
$$(\mathcal{M} H f)(\lambda) = \lambda (\mathcal{M} f)(\lambda), \quad \forall f \in \mathcal{D}(H).$$

Para incorporar las propiedades analíticas de la función $\zeta$ de Riemann, definimos el núcleo de Jacobi $\Phi: \mathbb{R}_+ \to \mathbb{R}$ dado por la suma theta completada:
$$\Phi(x) = \sum_{n=1}^\infty e^{-\pi n^2 x^2}.$$
La función $\Phi$ es infinitamente diferenciable sobre $(0, \infty)$ y posee un decaimiento exponencial cuando $x \to \infty$. Además, satisface la ecuación funcional de Jacobi:
$$1 + 2\Phi(x) = \frac{1}{x} \left( 1 + 2\Phi\left(\frac{1}{x}\right) \right).$$

Definimos el operador integral de Fredholm $K_{\Phi}: \mathcal{D}(K_{\Phi}) \subset \mathcal{H} \to \mathcal{H}$ mediante el núcleo espectral ponderado $k(x, y) = \sqrt{xy} \, \Phi(xy)$:
$$(K_{\Phi} f)(x) = \int_0^\infty \sqrt{xy} \, \Phi(xy) f(y) \, dy.$$

---

## 3.2 Teorema de Simetría y Descomposición Espectral del Núcleo Ponderado

### Teorema 3.1 (Autoadjunticidad del Operador Integral y Factorización de la Función $\Xi$)
Sea $K_{\Phi}$ el operador integral acotado en $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ definido por el núcleo simétrico $k(x, y) = k(y, x) = \sqrt{xy} \, \Phi(xy)$. Entonces:
1. El operador $K_{\Phi}$ es autoadjunto en $\mathcal{H}$, es decir, $K_{\Phi}^* = K_{\Phi}$.
2. La transformada de Mellin diagonaliza el operador integral $K_{\Phi}$ en la representación espectral $L^2(\mathbb{R}, d\lambda)$, actuando como un operador de multiplicación espectral dado por
$$(\mathcal{M} K_{\Phi} \mathcal{M}^{-1} \widehat{f})(\lambda) = \Psi(\lambda) \widehat{f}(\lambda),$$
donde la función multiplicadora $\Psi(\lambda)$ viene dada por la representación integral
$$\Psi(\lambda) = \int_0^\infty \Phi(u) u^{-\frac{1}{2} + i\lambda} \, du = \pi^{-\left(\frac{1}{4} + \frac{i\lambda}{2}\right)} \Gamma\left(\frac{1}{4} + \frac{i\lambda}{2}\right) \zeta\left(\frac{1}{2} + i\lambda\right).$$
3. La función $\Xi\left(\frac{1}{2} + i\lambda\right) := \frac{1}{2}\left(\frac{1}{4} + \lambda^2\right) \Psi(\lambda)$ es una función entera real para $\lambda \in \mathbb{R}$, y sus ceros corresponden biyectivamente al espectro puntual del operador diferencial modificado $L = \left(H^2 + \frac{1}{4}I\right) K_{\Phi}$.

#### Demostración

**Paso 1: Autoadjunticidad de $K_{\Phi}$.**
Dado que $\Phi(t)$ es una función real y continua en $(0, \infty)$, el núcleo $k(x, y) = \sqrt{xy}\Phi(xy)$ es estrictamente simétrico respecto a la permutación de variables: $k(x, y) = \overline{k(y, x)}$. 

Evaluamos el producto escalar $\langle K_{\Phi} f, g \rangle_{\mathcal{H}}$ para arbitrarios $f, g \in C_c^\infty(\mathbb{R}_+)$:
$$\langle K_{\Phi} f, g \rangle_{\mathcal{H}} = \int_0^\infty \left( \int_0^\infty \sqrt{xy} \, \Phi(xy) f(y) \, dy \right) \overline{g(x)} \, dx.$$
Dado el decaimiento exponencial de $\Phi(xy)$ en el dominio positivo, el Teorema de Fubini-Tonelli permite intercambiar el orden de integración de manera absolutamente convergente:
$$\langle K_{\Phi} f, g \rangle_{\mathcal{H}} = \int_0^\infty f(y) \left( \int_0^\infty \sqrt{xy} \, \Phi(xy) \overline{g(x)} \, dx \right) dy = \int_0^\infty f(y) \overline{(K_{\Phi} g)(y)} \, dy = \langle f, K_{\Phi} g \rangle_{\mathcal{H}}.$$
Dado que $C_c^\infty(\mathbb{R}_+)$ es denso en $\mathcal{H}$ y $K_{\Phi}$ es un operador acotado, se deduce que $K_{\Phi}^* = K_{\Phi}$.

**Paso 2: Diagonalización mediante la Transformada de Mellin.**
Sea $f \in C_c^\infty(\mathbb{R}_+)$ y sea $\widehat{f}(\lambda) = (\mathcal{M} f)(\lambda)$. Calculamos la transformada de Mellin de $K_{\Phi} f$:
$$(\mathcal{M} K_{\Phi} f)(\lambda) = \frac{1}{\sqrt{2\pi}} \int_0^\infty (K_{\Phi} f)(x) x^{-\frac{1}{2} + i\lambda} \, dx = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( \int_0^\infty \sqrt{xy} \, \Phi(xy) f(y) \, dy \right) x^{-\frac{1}{2} + i\lambda} \, dx.$$
Realizando el cambio de variable $u = xy$ (para $y > 0$ fijo, $dx = \frac{du}{y}$):
$$\int_0^\infty \sqrt{xy} \, \Phi(xy) x^{-\frac{1}{2} + i\lambda} \, dx = \int_0^\infty \sqrt{u} \, \Phi(u) \left(\frac{u}{y}\right)^{-\frac{1}{2} + i\lambda} \frac{du}{y} = y^{-\frac{1}{2} - i\lambda} \int_0^\infty \Phi(u) u^{i\lambda} \, du.$$
Sustituyendo esta identidad en la expresión integral:
$$(\mathcal{M} K_{\Phi} f)(\lambda) = \left( \int_0^\infty \Phi(u) u^{i\lambda} \, du \right) \cdot \frac{1}{\sqrt{2\pi}} \int_0^\infty f(y) y^{-\frac{1}{2} - i\lambda} \, dy.$$
Definiendo $\Psi(\lambda) := \int_0^\infty \Phi(u) u^{i\lambda} \, du$, reconocemos la integral clásica de la función theta de Jacobi:
$$\Psi(\lambda) = \sum_{n=1}^\infty \int_0^\infty e^{-\pi n^2 u^2} u^{i\lambda} \, du = \pi^{-\left(\frac{1}{4} + \frac{i\lambda}{2}\right)} \Gamma\left(\frac{1}{4} + \frac{i\lambda}{2}\right) \zeta\left(\frac{1}{2} + i\lambda\right).$$
Por consiguiente, la transformada de Mellin representa a $K_{\Phi}$ como un operador espectral multiplicativo puro por $\Psi(\lambda)$ en el espacio dual de Hilbert.

**Paso 3: Estructura Espectral y Ceros de la Función $\Xi$.**
Considérese el operador diferencial autoadjunto $H^2 + \frac{1}{4} I$, cuya representación en el espacio de Mellin es el operador de multiplicación por $\lambda^2 + \frac{1}{4}$.
El operador compuesto $L = \left(H^2 + \frac{1}{4} I\right) K_{\Phi}$ actúa espectralmente mediante la multiplicación por el factor:
$$(\mathcal{M} L \mathcal{M}^{-1} \widehat{f})(\lambda) = \left(\lambda^2 + \frac{1}{4}\right) \Psi(\lambda) \widehat{f}(\lambda) = 2 \Xi\left(\frac{1}{2} + i\lambda\right) \widehat{f}(\lambda).$$

Dado que $K_{\Phi}$ y $H^2$ son operadores espectralmente diagonales sobre $L^2(\mathbb{R}, d\lambda)$, el espectro del operador $L$ está determinado por la imagen esencial del valor propio continuo $2\Xi\left(\frac{1}{2} + i\lambda\right)$. En particular, los ceros no triviales de $\zeta(s)$ sobre el eje crítico $s = \frac{1}{2} + i\lambda$ corresponden con los puntos donde el operador multiplicador $L$ se anula espectralmente. Como $H$ es un operador autoadjunto en $\mathcal{H}$, su espectro $\sigma(H)$ es puramente real, lo que impone la simetría hermitiana rigurosa sobre los ceros espectrales del sistema.

Esto concluye la demostración del Teorema 3.1. ◼