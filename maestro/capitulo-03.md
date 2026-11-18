# Capítulo 3: Operadores Integrales de Mellin-Weil y Diagonalización de Kernels Convolutivos Multiplicativos

## 3.1 Estructura de los Operadores Integrales de Convolución Multiplicativa

Sea $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ el espacio de Hilbert separable sobre la semirrecta positiva $\mathbb{R}_+ = (0, \infty)$ equipado con la medida de Lebesgue estándar $dx$. Para una función medible $\Phi: \mathbb{R}_+ \to \mathbb{C}$, consideramos el operador integral de kernel convolutivo multiplicativo $K_\Phi$ definido formalmente sobre funciones $f \in C_c^\infty(\mathbb{R}_+)$ mediante la expresión
$$(K_\Phi f)(x) = \int_0^\infty \Phi\left(\frac{x}{y}\right) f(y) \, \frac{dy}{y}, \quad x \in \mathbb{R}_+.$$

El grupo multiplicativo $(\mathbb{R}_+, \cdot)$ es un grupo topológico abeliano localmente compacto con medida de Haar invariante a la izquierda $d\mu_H(y) = \frac{dy}{y}$. La operación de convolución asociativa en $L^1(\mathbb{R}_+, d\mu_H)$ determina la estructura del núcleo integral del operador $K_\Phi$.

Para establecer la acotación de $K_\Phi$ en $L^2(\mathbb{R}_+, dx)$, se introduce la medida ponderada de norma $L^1$ inducida por la representación de Mellin sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$:
$$\|\Phi\|_{1, -1/2} := \int_0^\infty |\Phi(u)| u^{-1/2} \, du.$$

---

## 3.2 Diagonalización Espectral sobre la Línea Crítica

### Teorema 3.1 (Teorema de Diagonalización de Mellin-Weil)
Sea $\Phi: \mathbb{R}_+ \to \mathbb{C}$ una función medible tal que $\|\Phi\|_{1, -1/2} < \infty$. Entonces:
1. El operador integral $K_\Phi$ se extiende de manera única a un operador lineal acotado $K_\Phi \in \mathcal{B}(L^2(\mathbb{R}_+, dx))$, cuya norma de operador satisface
   $$\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{1, -1/2}.$$
2. Bajo la transformada isométrica de Mellin sobre la línea crítica $\mathcal{M}_{1/2}: L^2(\mathbb{R}_+, dx) \to L^2(\mathbb{R}, d\gamma)$ dada por
   $$(\mathcal{M}_{1/2} f)(\lambda) = \int_0^\infty f(x) x^{-1/2 - i\lambda} \, dx, \quad d\gamma = \frac{d\lambda}{2\pi},$$
   el operador $K_\Phi$ es unitariamente equivalente al operador de multiplicación $M_{m_\Phi}$ actuando en $L^2(\mathbb{R}, d\gamma)$, es decir,
   $$\mathcal{M}_{1/2} K_\Phi \mathcal{M}_{1/2}^{-1} = M_{m_\Phi},$$
   donde el símbolo multiplicador $m_\Phi \in L^\infty(\mathbb{R})$ viene dado explícitamente por el transformado de Mellin de $\Phi$:
   $$m_\Phi(\lambda) = \int_0^\infty \Phi(u) u^{-1/2 - i\lambda} \, du.$$

#### Demostración

**Parte I: Acotación del operador y desigualdad de Young multiplicativa.**
Sea $f \in C_c^\infty(\mathbb{R}_+)$. Mediante el cambio de variable $u = x/y$ (de donde $y = x/u$ y $dy = -\frac{x}{u^2} du$), reescribimos la integral del operador $K_\Phi f(x)$ como:
$$(K_\Phi f)(x) = \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) \frac{du}{u}.$$

Tomando la norma $L^2$ e invocando la desigualdad de Minkowski para integrales continuas:
$$\|K_\Phi f\|_{\mathcal{H}} = \left( \int_0^\infty \left| \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) \frac{du}{u} \right|^2 dx \right)^{1/2}$$
$$\le \int_0^\infty |\Phi(u)| \left( \int_0^\infty \left| f\left(\frac{x}{u}\right) \right|^2 dx \right)^{1/2} \frac{du}{u}.$$

Efectuando el cambio de variable $z = x/u$ ($dx = u \, dz$) en la integral interior:
$$\int_0^\infty \left| f\left(\frac{x}{u}\right) \right|^2 dx = \int_0^\infty |f(z)|^2 u \, dz = u \|f\|_{\mathcal{H}}^2.$$

Sustituyendo este resultado en la desigualdad previa:
$$\|K_\Phi f\|_{\mathcal{H}} \le \int_0^\infty |\Phi(u)| \cdot u^{1/2} \|f\|_{\mathcal{H}} \frac{du}{u} = \left( \int_0^\infty |\Phi(u)| u^{-1/2} \, du \right) \|f\|_{\mathcal{H}} = \|\Phi\|_{1, -1/2} \|f\|_{\mathcal{H}}.$$
Puesto que $C_c^\infty(\mathbb{R}_+)$ es denso en $L^2(\mathbb{R}_+, dx)$, el operador $K_\Phi$ admite una extensión continua única a todo $\mathcal{H}$ con norma $\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{1, -1/2}$.

**Parte II: Diagonalización por la transformada de Mellin.**
Sea $f \in C_c^\infty(\mathbb{R}_+)$. Evaluamos la transformada de Mellin $(\mathcal{M}_{1/2} (K_\Phi f))(\lambda)$ para $\lambda \in \mathbb{R}$:
$$(\mathcal{M}_{1/2} (K_\Phi f))(\lambda) = \int_0^\infty \left( \int_0^\infty \Phi\left(\frac{x}{y}\right) f(y) \, \frac{dy}{y} \right) x^{-1/2 - i\lambda} \, dx.$$

Analizamos la integrabilidad absoluta del integrando doble para justificar la aplicación del Teorema de Fubini-Tonelli:
$$\int_0^\infty \int_0^\infty \left| \Phi\left(\frac{x}{y}\right) f(y) x^{-1/2 - i\lambda} \right| \frac{dy}{y} \, dx = \int_0^\infty |f(y)| \left( \int_0^\infty \left|\Phi\left(\frac{x}{y}\right)\right| x^{-1/2} \, dx \right) \frac{dy}{y}.$$
Mediante la sustitución $u = x/y$ ($dx = y \, du$):
$$\int_0^\infty \left|\Phi\left(\frac{x}{y}\right)\right| x^{-1/2} \, dx = \int_0^\infty |\Phi(u)| (uy)^{-1/2} y \, du = y^{1/2} \int_0^\infty |\Phi(u)| u^{-1/2} \, du = y^{1/2} \|\Phi\|_{1, -1/2}.$$
Sustituyendo esto en la integral exterior:
$$\int_0^\infty |f(y)| y^{1/2} \|\Phi\|_{1, -1/2} \frac{dy}{y} = \|\Phi\|_{1, -1/2} \int_0^\infty |f(y)| y^{-1/2} \, dy < \infty,$$
dado que $f \in C_c^\infty(\mathbb{R}_+)$. Por consiguiente, la integral doble es absolutamente integrable y el intercambio en el orden de integración es plenamente válido por el Teorema de Fubini-Tonelli.

Intercambiando las integrales:
$$(\mathcal{M}_{1/2} (K_\Phi f))(\lambda) = \int_0^\infty f(y) \left( \int_0^\infty \Phi\left(\frac{x}{y}\right) x^{-1/2 - i\lambda} \, dx \right) \frac{dy}{y}.$$

Sustituyendo nuevamente $x = u y$ en la integral interior respecto a $dx$:
$$\int_0^\infty \Phi\left(\frac{x}{y}\right) x^{-1/2 - i\lambda} \, dx = \int_0^\infty \Phi(u) (uy)^{-1/2 - i\lambda} y \, du = y^{1/2 - i\lambda} \int_0^\infty \Phi(u) u^{-1/2 - i\lambda} \, du.$$

Definiendo el multiplicador $m_\Phi(\lambda) := \int_0^\infty \Phi(u) u^{-1/2 - i\lambda} \, du$, observamos que es independiente de $y$. Sustituyendo esta expresión en la ecuación integral principal:
$$(\mathcal{M}_{1/2} (K_\Phi f))(\lambda) = \int_0^\infty f(y) \left( y^{1/2 - i\lambda} m_\Phi(\lambda) \right) \frac{dy}{y}$$
$$= m_\Phi(\lambda) \int_0^\infty f(y) y^{-1/2 - i\lambda} \, dy = m_\Phi(\lambda) (\mathcal{M}_{1/2} f)(\lambda).$$

**Parte III: Equivalencia unitaria.**
Puesto que $\mathcal{M}_{1/2}: L^2(\mathbb{R}_+, dx) \to L^2(\mathbb{R}, d\gamma)$ es una isometría unitaria (Teorema de Plancherel-Mellin), se deduce directamente que
$$K_\Phi = \mathcal{M}_{1/2}^{-1} M_{m_\Phi} \mathcal{M}_{1/2}.$$
Esto establece la equivalencia unitaria entre el operador integral $K_\Phi$ y el operador de multiplicación $M_{m_\Phi}$ por el símbolo $m_\Phi \in L^\infty(\mathbb{R})$, concluyendo la demostración del Teorema 3.1.

---

### Teorema 3.2 (Criterio de Autoadjunticidad del Operador Integral)
El operador integral $K_\Phi \in \mathcal{B}(L^2(\mathbb{R}_+, dx))$ es autoadjunto si y solo si la función núcleo $\Phi$ satisface la condición de simetría hermitiana
$$\Phi(u^{-1}) = u \, \overline{\Phi(u)} \quad \text{para casi todo } u \in \mathbb{R}_+.$$

#### Demostración
Por el Teorema 3.1, $K_\Phi$ es unitariamente equivalente al operador de multiplicación $M_{m_\Phi}$ en $L^2(\mathbb{R}, d\gamma)$. Un operador de multiplicación $M_{m_\Phi}$ es autoadjunto si y solo si su multiplicador es real casi en todas partes, es decir, $m_\Phi(\lambda) = \overline{m_\Phi(\lambda)}$ para casi todo $\lambda \in \mathbb{R}$.

Calculamos el complejo conjugado del multiplicador $m_\Phi(\lambda)$:
$$\overline{m_\Phi(\lambda)} = \overline{\int_0^\infty \Phi(u) u^{-1/2 - i\lambda} \, du} = \int_0^\infty \overline{\Phi(u)} u^{-1/2 + i\lambda} \, du.$$

Efectuamos el cambio de variable $v = u^{-1}$ ($u = v^{-1}$, $du = -v^{-2} dv$):
$$\overline{m_\Phi(\lambda)} = \int_\infty^0 \overline{\Phi(v^{-1})} v^{1/2 - i\lambda} (-v^{-2} dv) = \int_0^\infty \overline{\Phi(v^{-1})} v^{-3/2 - i\lambda} \, dv$$
$$= \int_0^\infty \left( v^{-1} \overline{\Phi(v^{-1})} \right) v^{-1/2 - i\lambda} \, dv.$$

Igualando las expresiones para $m_\Phi(\lambda)$ y $\overline{m_\Phi(\lambda)}$:
$$\int_0^\infty \Phi(v) v^{-1/2 - i\lambda} \, dv = \int_0^\infty \left( v^{-1} \overline{\Phi(v^{-1})} \right) v^{-1/2 - i\lambda} \, dv.$$

Por la unicidad de la transformada de Mellin en $L^2(\mathbb{R})$, las funciones transformadas coinciden en casi todo punto si y solo si sus núcleos satisfacen
$$\Phi(v) = v^{-1} \overline{\Phi(v^{-1})} \quad \text{para casi todo } v \in \mathbb{R}_+,$$
lo cual equivale rigurosamente a $\Phi(v^{-1}) = v \, \overline{\Phi(v)}$. Queda demostrado el Teorema 3.2. ◼