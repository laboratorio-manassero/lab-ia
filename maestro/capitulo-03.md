# Capítulo 3: Operadores de Convolución Multiplicativa y Representación Espectral

## 3.1 Núcleo de Convolución Multiplicativa y Dominio Denso
Sea $\mathcal{H}_0 = L^2((0, \infty), dx)$ el espacio de Hilbert separable definido en el Capítulo 2.

### Definición 3.1 (Operador de Convolución Multiplicativa)
Sea $\Phi: (0, \infty) \to \mathbb{C}$ una función medible Borel tal que $\Phi \in L^1((0, \infty), y^{-1} dy)$. Definimos el operador de convolución multiplicativa $K_\Phi$ en el dominio denso $\mathcal{D}(K_\Phi) = \mathcal{H}_0$ mediante la regla de asignación:
$$(K_\Phi f)(x) := \int_0^\infty \Phi(y) f(x/y) \frac{dy}{y^{3/2}}, \quad \text{casi en todo } x \in (0, \infty).$$

---

## 3.2 Diagonalización Espectral y Multiplicadores de Mellin

### Teorema 3.1 (Teorema del Multiplicador Espectral de Mellin-Plancherel)
El operador lineal $K_\Phi: \mathcal{H}_0 \to \mathcal{H}_0$ es un operador acotado que satisface $\|K_\Phi\|_{\mathcal{B}(\mathcal{H}_0)} \le \|\Phi\|_{L^1((0,\infty), y^{-1}dy)}$. Además, $K_\Phi$ es unitariamente equivalente al operador de multiplicación por el multiplicador $m_\Phi(\gamma) \in L^\infty(\mathbb{R})$ mediante la transformada de Mellin $\mathcal{M}_{1/2}$:
$$\mathcal{M}_{1/2}(K_\Phi f)(\gamma) = m_\Phi(\gamma) (\mathcal{M}_{1/2} f)(\gamma), \quad \text{casi en todo } \gamma \in \mathbb{R},$$
donde $m_\Phi(\gamma) = \int_0^\infty \Phi(y) y^{-1 + i\gamma} dy$.

#### Demostración
Sea $f \in C_c^\infty((0, \infty)) \subset \mathcal{H}_0$. Para justificar el intercambio de integración, evaluamos la integrabilidad absoluta del producto del núcleo con la transformada $\mathcal{M}_{1/2}$ sobre el espacio de medida $(0, \infty) \times (0, \infty)$ con medida $dx \, dy$:
$$\int_0^\infty \int_0^\infty \left| \Phi(y) f(x/y) x^{-\frac{1}{2} + i\gamma} y^{-\frac{3}{2}} \right| dx \, dy = \int_0^\infty |\Phi(y)| y^{-\frac{3}{2}} \left( \int_0^\infty |f(x/y)| x^{-\frac{1}{2}} dx \right) dy.$$
Efectuando el cambio de variable $u = x/y$ (con $dx = y \, du$), obtenemos $\int_0^\infty |f(u)| (yu)^{-1/2} y \, du = y^{1/2} \|f\|_{L^2((0,\infty), x^{-1}dx)}$. Sustituyendo esta relación:
$$\int_0^\infty |\Phi(y)| y^{-\frac{3}{2}} y^{\frac{1}{2}} dy \, \|f\|_{L^2((0,\infty), x^{-1}dx)} = \left( \int_0^\infty |\Phi(y)| \frac{dy}{y} \right) \|f\|_{L^2((0,\infty), x^{-1}dx)} < \infty.$$
Por el Teorema de Fubini-Tonelli, la función es integrable de manera absoluta sobre el espacio producto. Aplicamos el Teorema de Fubini para intercambiar el orden de integración en $\mathcal{M}_{1/2}(K_\Phi f)(\gamma)$:
$$\mathcal{M}_{1/2}(K_\Phi f)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( \int_0^\infty \Phi(y) f(x/y) y^{-3/2} dy \right) x^{-1/2 + i\gamma} dx$$
$$= \frac{1}{\sqrt{2\pi}} \int_0^\infty \Phi(y) y^{-3/2} \left( \int_0^\infty f(x/y) x^{-1/2 + i\gamma} dx \right) dy.$$
Mediante la sustitución $x = yu$, donde $x^{-1/2 + i\gamma} = y^{-1/2 + i\gamma} u^{-1/2 + i\gamma}$ y $dx = y \, du$, se deduce:
$$\int_0^\infty f(x/y) x^{-1/2 + i\gamma} dx = y^{1/2 + i\gamma} \int_0^\infty f(u) u^{-1/2 + i\gamma} du = \sqrt{2\pi} y^{1/2 + i\gamma} (\mathcal{M}_{1/2} f)(\gamma).$$
Sustituyendo el resultado en la integral iterada anterior:
$$\mathcal{M}_{1/2}(K_\Phi f)(\gamma) = \left( \int_0^\infty \Phi(y) y^{-3/2} y^{1/2 + i\gamma} dy \right) (\mathcal{M}_{1/2} f)(\gamma) = \left( \int_0^\infty \Phi(y) y^{-1 + i\gamma} dy \right) (\mathcal{M}_{1/2} f)(\gamma).$$
Definiendo $m_\Phi(\gamma) = \int_0^\infty \Phi(y) y^{-1 + i\gamma} dy$, resulta la relación de multiplicación $\mathcal{M}_{1/2}(K_\Phi f)(\gamma) = m_\Phi(\gamma) (\mathcal{M}_{1/2} f)(\gamma)$. Puesto que $|m_\Phi(\gamma)| \le \|\Phi\|_{L^1((0,\infty), y^{-1}dy)}$, el multiplicador es acotado en $L^\infty(\mathbb{R})$, lo cual asegura la acotación y la densidad de la extensión continua a $\mathcal{H}_0$. Queda demostrada la diagonalización espectral unitaria. ◼