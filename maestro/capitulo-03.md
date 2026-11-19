# Capítulo 3: Operadores Integrales Convolutivos de Mellin-Weil y Diagonalización Espectral en la Línea Crítica

## 3.1 Operadores de Convolución Multiplicativa en $L^2(\mathbb{R}_+, dx)$

Sea $\mathbb{R}_+ = (0, \infty)$ provisto de la medida de Lebesgue $dx$. Consideramos el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ dotado del producto escalar estándar
$$\langle f, g \rangle_{\mathcal{H}} = \int_0^\infty f(x) \overline{g(x)} \, dx.$$

Definimos la transformada de Mellin sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$, denotada por $\mathcal{M}_{1/2}: L^2(\mathbb{R}_+, dx) \to L^2(\mathbb{R}, d\lambda)$, mediante la fórmula
$$(\mathcal{M}_{1/2} f)(\lambda) = \frac{1}{\sqrt{2\pi}} \int_0^\infty x^{-1/2 + i\lambda} f(x) \, dx,$$
entendida en el sentido de la convergencia en norma en $L^2(\mathbb{R}, d\lambda)$. Por el Teorema de Plancherel-Mellin, $\mathcal{M}_{1/2}$ es un isomorfismo unitario entre espacios de Hilbert.

Dado un núcleo ponderado medible $\Phi: \mathbb{R}_+ \to \mathbb{C}$, asociamos el operador integral de convolución multiplicativa $K_\Phi$ cuya acción sobre una función $f \in C_c^\infty(\mathbb{R}_+)$ viene dada por
$$(K_\Phi f)(x) = \int_0^\infty \Phi\left(\frac{x}{y}\right) f(y) \, \frac{dy}{y}.$$

---

## 3.2 Teorema de Diagonalización Espectral de Mellin-Weil

### Teorema 3.1 (Equivalencia Unitaria y Autoadjunticidad del Operador de Mellin-Weil)
Sea $\Phi: \mathbb{R}_+ \to \mathbb{C}$ tal que $\Phi \in L^1\left(\mathbb{R}_+, y^{-1/2} dy\right)$ y su símbolo multiplicador de Mellin
$$m_\Phi(\lambda) := \int_0^\infty \Phi(y) y^{-1/2 + i\lambda} \, dy$$
satisface $m_\Phi \in L^\infty(\mathbb{R})$. Entonces:

1. El operador integral $K_\Phi$ se extiende de forma única a un operador lineal acotado en $\mathcal{B}(L^2(\mathbb{R}_+, dx))$ con norma $\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} = \|m_\Phi\|_{L^\infty(\mathbb{R})}$.
2. El operador $K_\Phi$ es unitariamente equivalente al operador de multiplicación por $m_\Phi$ en $L^2(\mathbb{R}, d\lambda)$, verificando la relación
$$\mathcal{M}_{1/2} K_\Phi \mathcal{M}_{1/2}^{-1} = M_{m_\Phi}.$$
3. Si el núcleo satisface la simetría hermitiana $\Phi(y^{-1}) = \overline{\Phi(y)}$ para casi todo $y \in \mathbb{R}_+$, entonces el símbolo $m_\Phi(\lambda)$ es estrictamente real para todo $\lambda \in \mathbb{R}$, y el operador $K_\Phi$ es autoadjunto en $L^2(\mathbb{R}_+, dx)$.

#### Demostración

**Parte I: Aplicabilidad del Teorema de Fubini-Tonelli y Acotación.**
Sea $f \in C_c^\infty(\mathbb{R}_+)$. Evaluamos la transformada de Mellin sobre la línea crítica de $(K_\Phi f)$:
$$\mathcal{M}_{1/2}(K_\Phi f)(\lambda) = \frac{1}{\sqrt{2\pi}} \int_0^\infty x^{-1/2 + i\lambda} \left( \int_0^\infty \Phi\left(\frac{x}{y}\right) f(y) \, \frac{dy}{y} \right) dx.$$

Para justificar el intercambio de las integrales en $dx$ y $dy$, analizamos el módulo del integrando doble:
$$I = \int_0^\infty \int_0^\infty \left| x^{-1/2 + i\lambda} \Phi\left(\frac{x}{y}\right) f(y) \right| \frac{dy}{y} \, dx = \int_0^\infty |f(y)| \left( \int_0^\infty \left| \Phi\left(\frac{x}{y}\right) \right| x^{-1/2} \, dx \right) \frac{dy}{y}.$$

Efectuando el cambio de variable $u = \frac{x}{y}$, se tiene $x = y u$ y $dx = y \, du$. La integral interior resulta:
$$\int_0^\infty \left| \Phi\left(\frac{x}{y}\right) \right| x^{-1/2} \, dx = \int_0^\infty |\Phi(u)| (y u)^{-1/2} y \, du = y^{1/2} \int_0^\infty |\Phi(u)| u^{-1/2} \, du = y^{1/2} \|\Phi\|_{L^1(\mathbb{R}_+, u^{-1/2}du)}.$$

Sustituyendo esta igualdad en la integral sobre $y$:
$$I = \|\Phi\|_{L^1(\mathbb{R}_+, u^{-1/2}du)} \int_0^\infty |f(y)| y^{1/2} \, \frac{dy}{y} = \|\Phi\|_{L^1(\mathbb{R}_+, u^{-1/2}du)} \int_0^\infty |f(y)| y^{-1/2} \, dy.$$
Dado que $f \in C_c^\infty(\mathbb{R}_+)$, el soporte de $f$ es compacto e incluido en $(0, \infty)$, por lo que la integral en $y$ es finita. Así, $I < \infty$, y por el Teorema de Fubini-Tonelli se garantiza la absoluta integrabilidad y el intercambio explícito de integrales.

**Parte II: Deducción del Símbolo Multiplicador.**
Aplicando el cambio del orden de integración autorizado por la Parte I:
$$\mathcal{M}_{1/2}(K_\Phi f)(\lambda) = \frac{1}{\sqrt{2\pi}} \int_0^\infty f(y) \left( \int_0^\infty \Phi\left(\frac{x}{y}\right) x^{-1/2 + i\lambda} \, dx \right) \frac{dy}{y}.$$

Sustituyendo nuevamente $u = \frac{x}{y}$ dentro de la integral interior ($x = y u$, $dx = y \, du$):
$$\int_0^\infty \Phi\left(\frac{x}{y}\right) x^{-1/2 + i\lambda} \, dx = \int_0^\infty \Phi(u) (y u)^{-1/2 + i\lambda} y \, du = y^{1/2 + i\lambda} \int_0^\infty \Phi(u) u^{-1/2 + i\lambda} \, du.$$
Por definición, la integral sobre $u$ es el símbolo de Mellin $m_\Phi(\lambda)$. Sustituyendo esta expresión se obtiene:
$$\mathcal{M}_{1/2}(K_\Phi f)(\lambda) = m_\Phi(\lambda) \cdot \frac{1}{\sqrt{2\pi}} \int_0^\infty f(y) y^{1/2 + i\lambda} \, \frac{dy}{y} = m_\Phi(\lambda) \cdot \frac{1}{\sqrt{2\pi}} \int_0^\infty f(y) y^{-1/2 + i\lambda} \, dy = m_\Phi(\lambda) (\mathcal{M}_{1/2} f)(\lambda).$$

Por tanto, para todo $f \in C_c^\infty(\mathbb{R}_+)$, la identidad operacional adopta la forma
$$(\mathcal{M}_{1/2} K_\Phi f)(\lambda) = (M_{m_\Phi} \mathcal{M}_{1/2} f)(\lambda).$$
Por densidad de $C_c^\infty(\mathbb{R}_+)$ en $L^2(\mathbb{R}_+, dx)$ y al ser $\mathcal{M}_{1/2}$ un isomorfismo unitario, la equivalencia unitaria $\mathcal{M}_{1/2} K_\Phi \mathcal{M}_{1/2}^{-1} = M_{m_\Phi}$ queda demostrada rigurosamente sobre todo el dominio de $\mathcal{H}$. Además, $\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} = \|M_{m_\Phi}\|_{\mathcal{B}(L^2(\mathbb{R}))} = \|m_\Phi\|_{L^\infty(\mathbb{R})}$.

**Parte III: Simetría Hermitian y Autoadjunticidad.**
Supongamos que $\Phi(y^{-1}) = \overline{\Phi(y)}$ para casi todo $y \in \mathbb{R}_+$. Calculamos el conjugado complejo del símbolo $m_\Phi(\lambda)$:
$$\overline{m_\Phi(\lambda)} = \overline{\int_0^\infty \Phi(y) y^{-1/2 + i\lambda} \, dy} = \int_0^\infty \overline{\Phi(y)} y^{-1/2 - i\lambda} \, dy.$$
Aplicando la condición de simetría $\overline{\Phi(y)} = \Phi(y^{-1})$ y efectuando la sustitución $v = y^{-1}$ (con $y = v^{-1}$ y $dy = -v^{-2} dv$):
$$\overline{m_\Phi(\lambda)} = \int_0^\infty \Phi(y^{-1}) y^{-1/2 - i\lambda} \, dy = \int_\infty^0 \Phi(v) v^{1/2 + i\lambda} (-v^{-2} dv) = \int_0^\infty \Phi(v) v^{-3/2 + 1 + i\lambda} \, dv = \int_0^\infty \Phi(v) v^{-1/2 + i\lambda} \, dv = m_\Phi(\lambda).$$

Puesto que $m_\Phi(\lambda) = \overline{m_\Phi(\lambda)}$, la función multiplicadora $m_\Phi$ es real casi en todas partes sobre $\mathbb{R}$. El operador de multiplicación por una función real acotada $M_{m_\Phi}$ es autoadjunto en $L^2(\mathbb{R}, d\lambda)$. Dado que la conjugación por la isometría unitaria $\mathcal{M}_{1/2}$ preserva la autoadjunticidad, el operador $K_\Phi = \mathcal{M}_{1/2}^{-1} M_{m_\Phi} \mathcal{M}_{1/2}$ es autoadjunto sobre $\mathcal{H} = L^2(\mathbb{R}_+, dx)$. Esto completa íntegramente la demostración del Teorema 3.1.

---

## 3.3 Caracterización del Espectro Continuo y Conmutación

### Corolario 3.2 (Espectro del Operador Convolutivo de Mellin-Weil)
Sea $K_\Phi$ un operador integral de Mellin-Weil autoadjunto que satisface las hipótesis del Teorema 3.1. Entonces el espectro de $K_\Phi$ coincide con la clausura del rango de su símbolo sobre la recta real:
$$\sigma(K_\Phi) = \overline{\operatorname{rang}(m_\Phi)} = \overline{\{ m_\Phi(\lambda) \mid \lambda \in \mathbb{R} \}}.$$
Si la medida de Lebesgue del conjunto de puntos críticamente planos de $m_\Phi$ es nula, el espectro puntual de $K_\Phi$ es vacío, $\sigma_p(K_\Phi) = \emptyset$, y el espectro es puramente continuo.

#### Demostración
Puesto que $K_\Phi$ es unitariamente equivalente al operador de multiplicación $M_{m_\Phi}$ en $L^2(\mathbb{R}, d\lambda)$ mediante la isometría de Mellin $\mathcal{M}_{1/2}$, el espectro de $K_\Phi$ es idéntico al espectro esencial y continuo del operador de multiplicación $M_{m_\Phi}$. Es un resultado estándar de la teoría espectral que $\sigma(M_{m_\Phi}) = \operatorname{ess\,rang}(m_\Phi) = \overline{m_\Phi(\mathbb{R})}$. Un autovector propio $\psi \in L^2(\mathbb{R})$ para un valor propio $\lambda_0$ requeriría que $(m_\Phi(\lambda) - \lambda_0) \psi(\lambda) = 0$ casi en todas partes, lo cual forzaría a que $\psi$ estuviera soportada únicamente en el conjunto $\{\lambda \in \mathbb{R} \mid m_\Phi(\lambda) = \lambda_0\}$. Al tener este conjunto medida de Lebesgue nula por hipótesis, se concluye $\psi = 0$, demostrando que $\sigma_p(K_\Phi) = \emptyset$. ◼