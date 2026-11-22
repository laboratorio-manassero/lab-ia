# Capítulo 4: Operador de Inversión Espacial e Invariancia Espectral en la Línea Crítica

## 4.1 Operador Involutivo de Inversión
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, se define el operador de inversión $S: L^2(J, dx) \to L^2(J, dx)$ mediante la prescripción funcional:
$$(S f)(x) := \frac{1}{x} f\left( \frac{1}{x} \right), \quad f \in L^2(J, dx).$$

### Teorema 4.1 (Propiedades Unitarias y Dualidad Espectral de Inversión)
El operador $S$ es unitario, autoadjunto e involutivo en $L^2(J, dx)$, satisfaciendo $S^* = S = S^{-1}$. Además, la transformada de Mellin $\mathcal{M}_{1/2}$ entrelaza la inversión espacial $S$ con la reflexión espectral en la línea crítica $\operatorname{Re}(s) = 1/2$:
$$(\mathcal{M}_{1/2} S f)(\gamma) = (\mathcal{M}_{1/2} f)(-\gamma), \quad \forall \gamma \in \mathbb{R}, \; \forall f \in L^2(J, dx).$$

#### Demostración
Efectuando el cambio de variable $u = 1/x$, con medida diferencial $dx = u^{-2} du$, evaluamos la norma $L^2$ de la imagen de $f$ bajo $S$:
$$\|S f\|_{L^2(J)}^2 = \int_0^\infty \frac{1}{x^2} \left| f\left(\frac{1}{x}\right) \right|^2 dx = \int_0^\infty |f(u)|^2 du = \|f\|_{L^2(J)}^2.$$
Así, $S$ es una isometría. Asimismo, calculando la doble aplicación $(S^2 f)(x)$:
$$(S^2 f)(x) = S \left( \frac{1}{x} f\left(\frac{1}{x}\right) \right) = \frac{1}{x} \left( x f(x) \right) = f(x),$$
obtenemos la propiedad involutiva $S^2 = I$. Puesto que $S$ es una isometría suyectiva e involutiva, se deduce que $S^* = S = S^{-1}$.

Para demostrar el entrelazamiento con la transformada de Mellin, sea $f \in C_c^\infty(J)$. Aplicando la definición de $\mathcal{M}_{1/2}$:
$$(\mathcal{M}_{1/2} S f)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \frac{1}{x} f\left(\frac{1}{x}\right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Sustituyendo $y = 1/x$, lo cual implica $x = 1/y$ y $dx = -y^{-2} dy$, se obtiene:
$$(\mathcal{M}_{1/2} S f)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty y f(y) y^{\frac{1}{2} - i \gamma} y^{-2} \, dy = \frac{1}{\sqrt{2\pi}} \int_0^\infty f(y) y^{-\frac{1}{2} + i(-\gamma)} \, dy.$$
Por definición explícita de la transformada de Mellin sobre el parámetro espectral $-\gamma$:
$$(\mathcal{M}_{1/2} S f)(\gamma) = (\mathcal{M}_{1/2} f)(-\gamma).$$
Por la densidad de $C_c^\infty(J)$ en $L^2(J, dx)$ y la continuidad de los operadores involucrados, la relación se extiende a la totalidad del espacio de Hilbert $L^2(J, dx)$. ◼