# Capítulo 4: Operador Integral de Poisson-Mellin y Diagonalización Espectral

## 4.1 El Operador Integral de Poisson-Mellin
Definimos el operador integral de Poisson-Mellin $K_0: C_c^\infty(0,\infty) \to L^2(0,\infty, dx)$ mediante la convolución en el grupo multiplicativo $\mathbb{R}_{>0}$:
$$(K_0 \varphi)(x) := \int_0^\infty k\left(\frac{x}{y}\right) \varphi(y) \frac{dy}{y}, \quad \varphi \in C_c^\infty(0,\infty),$$
donde el núcleo $k: (0,\infty) \to \mathbb{R}$ está dado por la función theta incompleta $k(u) = \sum_{n=1}^\infty e^{-\pi n^2 u^2}$.

### Teorema 4.1 (Diagonalización Espectral de $K_0$)
El operador $K_0$ conmuta con el generador infinitesimal de dilataciones $D$ y es diagonalizado por la transformada unitaria de Mellin $\mathcal{M}_{1/2}: L^2(0,\infty, dx) \to L^2(\mathbb{R}, d\gamma)$. Para toda $\varphi \in C_c^\infty(0,\infty)$ y $\gamma \in \mathbb{R}$, se verifica:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \frac{1}{2} \Phi\left(\frac{1}{2} + i\gamma\right) (\mathcal{M}_{1/2} \varphi)(\gamma),$$
donde $\Phi(s) := \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$ es la función entera completada de Riemann.

#### Demostración
Aplicando la definición de la transformada de Mellin $\mathcal{M}_{1/2}$ a la imagen del operador $K_0 \varphi$:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( \int_0^\infty k\left(\frac{x}{y}\right) \varphi(y) \frac{dy}{y} \right) x^{-\frac{1}{2} + i\gamma} dx.$$
Puesto que $\varphi \in C_c^\infty(0,\infty)$ y $k(u)$ posee decaimiento exponencial cuando $u \to \infty$, el teorema de Fubini-Tonelli permite intercambiar el orden de integración:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \varphi(y) \left( \int_0^\infty k\left(\frac{x}{y}\right) x^{-\frac{1}{2} + i\gamma} dx \right) \frac{dy}{y}.$$
Efectuando el cambio de variable $u = x/y$, se obtiene $dx = y \, du$, de modo que:
$$\int_0^\infty k\left(\frac{x}{y}\right) x^{-\frac{1}{2} + i\gamma} dx = \int_0^\infty k(u) (u y)^{-\frac{1}{2} + i\gamma} y \, du = y^{\frac{1}{2} + i\gamma} \int_0^\infty k(u) u^{-\frac{1}{2} + i\gamma} du.$$
Sustituyendo este resultado en la integral doble obtenemos la factorización exacta:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \left( \int_0^\infty k(u) u^{-\frac{1}{2} + i\gamma} du \right) \left( \frac{1}{\sqrt{2\pi}} \int_0^\infty \varphi(y) y^{-\frac{1}{2} + i\gamma} dy \right).$$
Sustituyendo la serie $k(u) = \sum_{n=1}^\infty e^{-\pi n^2 u^2}$ e intercambiando la suma con la integral por convergencia uniforme sobre compactos:
$$\int_0^\infty k(u) u^{-\frac{1}{2} + i\gamma} du = \sum_{n=1}^\infty \int_0^\infty e^{-\pi n^2 u^2} u^{-\frac{1}{2} + i\gamma} du.$$
Mediante la sustitución $t = \pi n^2 u^2$, con $du = \frac{1}{2\sqrt{\pi} n} t^{-1/2} dt$, la integral individual se transforma en la representación integral de la función Gamma:
$$\int_0^\infty e^{-\pi n^2 u^2} u^{-\frac{1}{2} + i\gamma} du = \frac{1}{2} (\pi n^2)^{-\frac{1}{2}\left(\frac{1}{2}+i\gamma\right)} \int_0^\infty e^{-t} t^{\frac{1}{2}\left(\frac{1}{2}+i\gamma\right)-1} dt = \frac{1}{2} \pi^{-\frac{1}{2}\left(\frac{1}{2}+i\gamma\right)} \Gamma\left(\frac{\frac{1}{2}+i\gamma}{2}\right) n^{-\left(\frac{1}{2}+i\gamma\right)}.$$
Sumando sobre $n \ge 1$, emerge de forma explícita la función zeta de Riemann $\zeta\left(\frac{1}{2}+i\gamma\right)$:
$$\int_0^\infty k(u) u^{-\frac{1}{2} + i\gamma} du = \frac{1}{2} \pi^{-\frac{\frac{1}{2}+i\gamma}{2}} \Gamma\left(\frac{\frac{1}{2}+i\gamma}{2}\right) \zeta\left(\frac{1}{2}+i\gamma\right) = \frac{1}{2} \Phi\left(\frac{1}{2}+i\gamma\right).$$
Por consiguiente, $(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \frac{1}{2} \Phi\left(\frac{1}{2} + i\gamma\right) (\mathcal{M}_{1/2} \varphi)(\gamma)$. El operador $K_0$ queda formalmente diagonalizado mediante la multiplicador espectral definido por la función completada de Riemann-Weber sobre la línea crítica $\operatorname{Re}(s) = 1/2$. ◼