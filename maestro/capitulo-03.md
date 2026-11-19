# Capítulo 3: Operadores de Convolución Multiplicativa y Multiplicadores de Mellin

## 3.1 Operador de Convolución de Kernel Núcleo
Sea $\mathcal{H} = L^2((0,\infty), dx)$ el espacio de Hilbert equipado con la medida estándar de Lebesgue. Para cualquier función núcleo $\Phi \in L^1((0,\infty), x^{-1/2} dx)$, se define el operador de convolución multiplicativa $K_\Phi: \mathcal{D}(K_\Phi) \subseteq \mathcal{H} \to \mathcal{H}$ con dominio denso $\mathcal{D}(K_\Phi) = \mathcal{H}$ mediante la regla de asignación integral:
$$(K_\Phi f)(x) := \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) \frac{du}{u}, \quad \text{para casi todo } x \in (0,\infty).$$

---

## 3.2 El Teorema del Multiplicador de Mellin

### Teorema 3.1 (Factorización Espectral de Convoluciones)
Sea $\Phi \in L^1((0,\infty), x^{-1/2} dx)$ y definase el multiplicador continuo de Mellin $m_\Phi(t) := \int_0^\infty \Phi(u) u^{-1/2 + it} \frac{du}{u}$ para $t \in \mathbb{R}$. Entonces el operador $K_\Phi$ es acotado en $\mathcal{H}$ y para toda $f \in \mathcal{H}$ se cumple la identidad espectral:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = m_\Phi(t) (\mathcal{M}_{1/2} f)(t), \quad \text{para casi todo } t \in \mathbb{R}.$$

#### Demostración
Sea $f \in C_c^\infty((0,\infty))$. La transformada de Mellin ponderada de $K_\Phi f$ viene dada por la expresión:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) \frac{du}{u} \right) x^{-1/2 + it} \, dx.$$

Para justificar de forma rigurosa la permutación de los órdenes de integración, analizamos el valor absoluto del integrando de dos variables sobre la variedad producto $(0,\infty) \times (0,\infty)$ bajo la medida $dx \otimes du$:
$$J = \int_0^\infty \int_0^\infty |\Phi(u)| \left|f\left(\frac{x}{u}\right)\right| x^{-1/2} \frac{du}{u} \, dx.$$
Efectuando el cambio de variable $y = x/u$ en la integral respecto a $x$, con diferencial $dx = u \, dy$:
$$J = \int_0^\infty |\Phi(u)| u^{-1/2} \frac{du}{u} \int_0^\infty |f(y)| y^{-1/2} \, dy = \|\Phi\|_{L^1(x^{-1/2}dx)} \|f\|_{L^1(x^{-1/2}dx)} < \infty.$$
Puesto que $J < \infty$, la condición del Teorema de Fubini-Tonelli se satisface rigurosamente. En consecuencia, aplicando la conmutación de integrales:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \Phi(u) \left( \int_0^\infty f\left(\frac{x}{u}\right) x^{-1/2 + it} \, dx \right) \frac{du}{u}.$$
Sustituyendo $x = u y$ en la integral interna ($dx = u \, dy$, $x^{-1/2+it} = u^{-1/2+it} y^{-1/2+it}$):
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \left( \int_0^\infty \Phi(u) u^{-1/2 + it} \frac{du}{u} \right) \left( \frac{1}{\sqrt{2\pi}} \int_0^\infty f(y) y^{-1/2 + it} \, dy \right) = m_\Phi(t) (\mathcal{M}_{1/2} f)(t).$$
Por la densidad de $C_c^\infty((0,\infty))$ en $\mathcal{H}$ y la unitariedad de $\mathcal{M}_{1/2}$, la relación se extiende de manera única a todo $f \in \mathcal{H}$. ◼