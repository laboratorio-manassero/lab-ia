# Capítulo 4: Operador Integral de Poisson-Mellin y Representación Espectral de la Función Zeta

## 4.1 Operador Integral de Poisson-Mellin
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, definimos el núcleo espectral suavizado $k: J \to \mathbb{R}$ mediante la serie gaussiana:
$$k(u) := \sum_{n=1}^\infty e^{-\pi n^2 u^2}, \quad u \in J.$$
El operador integral de Poisson-Mellin $K_0: C_c^\infty(J) \subset \mathcal{H}_0 \to \mathcal{H}_0$ se define como la convolución multiplicativa respecto a la medida de Haar $y^{-1}dy$:
$$(K_0 \varphi)(x) := \int_0^\infty k\left(\frac{x}{y}\right) \varphi(y) \frac{dy}{y}, \quad \varphi \in C_c^\infty(J).$$

### Teorema 4.1 (Diagonalización Espectral del Operador $K_0$)
El operador integral $K_0$ es simétrico en $\mathcal{H}_0$. Su representación diagonal bajo la transformada unitaria de Mellin $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ viene dada por:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \frac{1}{2} \Phi\left(\frac{1}{2} + i\gamma\right) (\mathcal{M}_{1/2} \varphi)(\gamma), \quad \forall \gamma \in \mathbb{R}, \; \forall \varphi \in C_c^\infty(J),$$
donde $\Phi(s) = \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$ denota la función zeta completada de Riemann.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$ y fijemos $s = \frac{1}{2} + i\gamma$ con $\gamma \in \mathbb{R}$. Evaluando la transformada $\mathcal{M}_{1/2}$ sobre la imagen $(K_0 \varphi)(x)$:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( \int_0^\infty k\left(\frac{x}{y}\right) \varphi(y) \frac{dy}{y} \right) x^{-\frac{1}{2} + i\gamma} \, dx.$$
Dado que $\operatorname{supp}(\varphi) \subset J$ es compacto y $k(u)$ decrece exponencialmente en el infinito, el Teorema de Fubini-Tonelli permite intercambiar el orden de integración:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \varphi(y) \left( \int_0^\infty k\left(\frac{x}{y}\right) x^{-\frac{1}{2} + i\gamma} \, dx \right) \frac{dy}{y}.$$
Efectuando la sustitución de variable $u = x/y$, tal que $dx = y \, du$, la integral interna se transforma en:
$$\int_0^\infty k\left(\frac{x}{y}\right) x^{-\frac{1}{2} + i\gamma} \, dx = \int_0^\infty k(u) (u y)^{-\frac{1}{2} + i\gamma} y \, du = y^{\frac{1}{2} + i\gamma} \int_0^\infty k(u) u^{s - 1} \, du.$$
Sustituyendo la definición de $k(u)$ e integrando término a término sobre la serie convergente:
$$\int_0^\infty k(u) u^{s-1} \, du = \sum_{n=1}^\infty \int_0^\infty e^{-\pi n^2 u^2} u^{s-1} \, du.$$
Mediante la transformación $t = \pi n^2 u^2$, obtenemos la identidad fundamental de Mellin:
$$\int_0^\infty e^{-\pi n^2 u^2} u^{s-1} \, du = \frac{1}{2} (\pi n^2)^{-\frac{s}{2}} \int_0^\infty e^{-t} t^{\frac{s}{2} - 1} \, dt = \frac{1}{2} \pi^{-\frac{s}{2}} n^{-s} \Gamma\left(\frac{s}{2}\right).$$
Sumando sobre $n \ge 1$, hallamos la función zeta completada $\Phi(s)$:
$$\int_0^\infty k(u) u^{s-1} \, du = \frac{1}{2} \pi^{-\frac{s}{2}} \Gamma\left(\frac{s}{2}\right) \sum_{n=1}^\infty n^{-s} = \frac{1}{2} \Phi(s).$$
Sustituyendo este factor en la transformada de Mellin original:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \frac{1}{2} \Phi\left(\frac{1}{2} + i\gamma\right) \cdot \frac{1}{\sqrt{2\pi}} \int_0^\infty \varphi(y) y^{-\frac{1}{2} + i\gamma} \, dy = \frac{1}{2} \Phi\left(\frac{1}{2} + i\gamma\right) (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Así, el operador $K_0$ queda rigurosamente diagonalizado como el multiplicador espectral $\frac{1}{2}\Phi(\frac{1}{2}+i\gamma)$ en el dominio espectral de Mellin. ◼