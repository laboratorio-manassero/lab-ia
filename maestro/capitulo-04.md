# Capítulo 4: Operador Integral de Poisson-Mellin y Núcleo de Riemann-Weber

## 4.1 Operador Integral de Poisson-Mellin
Definimos el operador integral de Poisson-Mellin $K_0: C_c^\infty(0,\infty) \to L^2((0,\infty), dx)$ mediante la convolución en la medida de Haar sobre $\mathbb{R}_{>0}$ con el núcleo diferenciable $k(u) = 2 \sum_{n=1}^\infty (2\pi^2 n^4 u^2 - 3\pi n^2 u) e^{-\pi n^2 u}$:
$$(K_0 \varphi)(x) := \int_0^\infty k\left(\frac{x}{y}\right) \varphi(y) \frac{dy}{y}, \quad \varphi \in C_c^\infty(0,\infty).$$

### Teorema 4.1 (Representación Espectral del Operador $K_0$)
El operador $K_0$ conmuta con el generador infinitesimal de dilataciones $D$ y es diagonalizado de forma unívoca por la transformada de Mellin $\mathcal{M}_{1/2}$. Para todo $\gamma \in \mathbb{R}$ y todo $\varphi \in C_c^\infty(0,\infty)$, se cumple la identidad espectral:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \Xi\left(\frac{1}{2} + i\gamma\right) (\mathcal{M}_{1/2} \varphi)(\gamma),$$
donde $\Xi(s) = \frac{1}{2} s(s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$ denota la función entera Xi de Riemann-Weber.

#### Demostración
Sea $\varphi \in C_c^\infty(0,\infty)$. Aplicando la definición formal de la transformada de Mellin $\mathcal{M}_{1/2}$ a la acción del operador integral $K_0 \varphi$:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( \int_0^\infty k\left(\frac{x}{y}\right) \varphi(y) \frac{dy}{y} \right) x^{-\frac{1}{2} + i\gamma} dx.$$
Efectuando el cambio de variable $u = x/y$ para $y > 0$ fijo, obtenemos $dx = y \, du$, de donde $x^{-\frac{1}{2} + i\gamma} = u^{-\frac{1}{2} + i\gamma} y^{-\frac{1}{2} + i\gamma}$. Puesto que $k(u)$ posee decaimiento exponencial cuando $u \to \infty$ y $u \to 0^+$, la función $k(x/y)\varphi(y)y^{-1}x^{-1/2}$ es absolutamente integrable sobre $(0,\infty) \times (0,\infty)$. Por el Teorema de Fubini-Tonelli, desacoplamos la integral doble en el producto de dos transformadas independientes:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \left( \int_0^\infty k(u) u^{-\frac{1}{2} + i\gamma} \frac{du}{u} \right) \left( \frac{1}{\sqrt{2\pi}} \int_0^\infty \varphi(y) y^{-\frac{1}{2} + i\gamma} dy \right).$$
El segundo factor corresponde exactamente a $(\mathcal{M}_{1/2} \varphi)(\gamma)$. Para el primer factor, definiendo la variable compleja $s = \frac{1}{2} + i\gamma$, integramos término a término la serie del núcleo $k(u)$ utilizando la identidad Mellin de la función teta de Jacobi $\psi(u) = \sum_{n=1}^\infty e^{-\pi n^2 u}$:
$$\int_0^\infty k(u) u^{s-1} du = \frac{1}{2} s(s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s) = \Xi(s).$$
Sustituyendo $s = \frac{1}{2} + i\gamma$, se verifica formalmente la multiplicación por el autovalor $\Xi\left(\frac{1}{2} + i\gamma\right)$, concluyendo la demostración. ◼