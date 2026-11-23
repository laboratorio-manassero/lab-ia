# Capítulo 4: Perturbación Integral del Operador Espectral y Núcleo de Poisson-Mellin

## 4.1 Operador Integral Invariante por Dilataciones
Sea $J = (0, \infty)$ el espacio medible dotado de la medida invariante de Haar $d\mu(y) = y^{-1} dy$. Consideramos la función de núcleo $k \in L^1(J, d\mu)$ dada por la serie theta no nula $k(u) = \sum_{n=1}^\infty e^{-\pi n^2 u^2}$.

### Definición 4.1 (Operador Integral de Poisson-Mellin)
Sobre el dominio denso $\mathcal{D}_0 = C_c^\infty(J) \subset L^2(J, dx)$, se define el operador integral convolutivo invariantivo por dilataciones $K_0: \mathcal{D}_0 \to L^2(J, dx)$ mediante la acción:
$$(K_0 \varphi)(x) := \int_0^\infty k\left(\frac{x}{y}\right) \varphi(y) \frac{dy}{y}, \quad \varphi \in \mathcal{D}_0.$$

## 4.2 Diagonalización Espectral del Núcleo Integrativo

### Teorema 4.1 (Representación Espectral via Función Zeta Completada)
El operador $K_0$ es multiplicativamente diagonalizado por la transformada de Mellin ponderada $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$. Para todo $\varphi \in C_c^\infty(J)$ y $\gamma \in \mathbb{R}$, se cumple la identidad de multiplicador:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \frac{1}{2} \Phi\left(\frac{1}{2} + i\gamma\right) (\mathcal{M}_{1/2} \varphi)(\gamma),$$
donde $\Phi(s) = \pi^{-s/2} \Gamma(s/2) \zeta(s)$ representa la función entera de Riemann-Weber completada sobre el plano complejo.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$. Aplicando la definición de la transformada $\mathcal{M}_{1/2}$ a la imagen $(K_0 \varphi)(x)$:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( \int_0^\infty k\left(\frac{x}{y}\right) \varphi(y) \frac{dy}{y} \right) x^{-\frac{1}{2} + i\gamma} dx.$$
Puesto que $k \in L^1(J, d\mu)$ y $\varphi \in C_c^\infty(J)$, el teorema de Fubini-Tonelli permite intercambiar el orden de integración. Efectuando el cambio de variable $u = x/y$ con $dx = y \, du$:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \varphi(y) \left( \int_0^\infty k(u) (u y)^{-\frac{1}{2} + i\gamma} du \right) \frac{dy}{y}.$$
Factorizando las integrales simples acopladas obtenemos:
$$(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \left( \int_0^\infty k(u) u^{-\frac{1}{2} + i\gamma} du \right) \left( \frac{1}{\sqrt{2\pi}} \int_0^\infty \varphi(y) y^{-\frac{1}{2} + i\gamma} dy \right).$$
El segundo término es exactamente $(\mathcal{M}_{1/2} \varphi)(\gamma)$. Para evaluar el primer término, introducimos la serie de $k(u)$ e intercambiamos la suma con la integral por convergencia uniforme absoluta:
$$\int_0^\infty k(u) u^{-\frac{1}{2} + i\gamma} du = \sum_{n=1}^\infty \int_0^\infty e^{-\pi n^2 u^2} u^{s - 1} du, \quad s = \frac{1}{2} + i\gamma.$$
Mediante la sustitución $t = \pi n^2 u^2$, con $u = (\pi n^2)^{-1/2} t^{1/2}$ y $du = \frac{1}{2} (\pi n^2)^{-1/2} t^{-1/2} dt$:
$$\int_0^\infty e^{-\pi n^2 u^2} u^{s-1} du = \frac{1}{2} \pi^{-s/2} n^{-s} \int_0^\infty e^{-t} t^{\frac{s}{2} - 1} dt = \frac{1}{2} \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) n^{-s}.$$
Sumando sobre $n \ge 1$ para $\operatorname{Re}(s) = \frac{1}{2} > 0$, la serie Dirichlet converge absolutamente a $\zeta(s)$:
$$\int_0^\infty k(u) u^{s - 1} du = \frac{1}{2} \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s) = \frac{1}{2} \Phi(s).$$
Por consiguiente, $(\mathcal{M}_{1/2} K_0 \varphi)(\gamma) = \frac{1}{2} \Phi\left(\frac{1}{2} + i\gamma\right) (\mathcal{M}_{1/2} \varphi)(\gamma)$, completando la demostración. ◼