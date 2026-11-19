# Capítulo 3: Operadores de Convolución de Mellin-Weil y Diagonalización Espectral

## 3.1 Estructura de los Núcleos Integrales de Mellin-Weil

Sea $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ el espacio de Hilbert de las funciones medibles integrables al cuadrado sobre $\mathbb{R}_+ = (0, \infty)$ con respecto a la medida de Lebesgue estándar $dx$. En este capítulo se formaliza la teoría espectral de los operadores integrales de convolución multiplicativa de Mellin-Weil actuando sobre $\mathcal{H}$, estableciendo su representación funcional unitaria y la estructura de su espectro.

Definimos la familia de operadores integrales de convolución de Mellin-Weil $K_\Phi: \mathcal{D}(K_\Phi) \subset \mathcal{H} \to \mathcal{H}$ asociados a un núcleo medible $\Phi: \mathbb{R}_+ \to \mathbb{C}$ mediante la acción
$$(K_\Phi f)(x) = \int_0^\infty \Phi\left(\frac{x}{y}\right) f(y) \, \frac{dy}{y}, \quad x \in \mathbb{R}_+.$$

Para garantizar que $K_\Phi$ constituya un operador lineal acotado bien definido sobre todo el espacio de Hilbert $\mathcal{H}$, requerimos que el núcleo $\Phi$ satisfaga la condición de integrabilidad ponderada
$$\|\Phi\|_{L^1(\mathbb{R}_+, y^{-1/2} d^\times y)} := \int_0^\infty |\Phi(u)| u^{-1/2} \, du < \infty,$$
donde $d^\times y = y^{-1} dy$ denota la medida de Haar multiplicativa invariante sobre el grupo topológico $(\mathbb{R}_+, \cdot)$.

---

## 3.2 Teorema Fundamental de Diagonalización de Mellin-Weil

### Teorema 3.1 (Diagonalización y Unitaridad de Operadores de Mellin-Weil)
Sea $\Phi: \mathbb{R}_+ \to \mathbb{C}$ una función medible tal que $c_\Phi := \int_0^\infty |\Phi(u)| u^{-1/2} \, du < \infty$.

1. **Acotación:** El operador integral $K_\Phi$ es un operador lineal acotado en $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ con norma de operador acotada por
   $$\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le c_\Phi.$$
2. **Equivalencia Unitaria:** El operador $K_\Phi$ es unitariamente equivalente al operador de multiplicación $M_{m_\Phi}$ sobre el espacio $L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$ mediante la transformada isométrica de Mellin $\mathcal{M}_{1/2}: L^2(\mathbb{R}_+, dx) \to L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$, es decir,
   $$\mathcal{M}_{1/2} K_\Phi \mathcal{M}_{1/2}^{-1} = M_{m_\Phi},$$
   donde el símbolo multiplicador $m_\Phi \in L^\infty(\mathbb{R}) \cap C(\mathbb{R})$ está dado por la transformada de Mellin evaluada sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$:
   $$m_\Phi(t) = (\mathcal{M}_{1/2} \Phi)(t) = \int_0^\infty u^{-1/2 - it} \Phi(u) \, du.$$
3. **Autoadjunticidad:** Si el núcleo satisface la simetría de hermiticidad $\Phi(u^{-1}) = \overline{\Phi(u)}$ casi en todas partes sobre $\mathbb{R}_+$, entonces $m_\Phi(t) \in \mathbb{R}$ para todo $t \in \mathbb{R}$, y el operador $K_\Phi$ es autoadjunto en $\mathcal{H}$:
   $$K_\Phi = K_\Phi^*.$$

#### Demostración

**Parte I: Acotación del operador $K_\Phi$.**  
Sea $f \in L^2(\mathbb{R}_+, dx)$. Realizando la sustitución de variable $u = x/y$ dentro del núcleo de integración de $(K_\Phi f)(x)$, obtenemos $y = x/u$ y $dy/y = du/u$. Por consiguiente, la acción del operador adopta la forma
$$(K_\Phi f)(x) = \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) \frac{du}{u}.$$
Evaluamos la norma $L^2$ de $K_\Phi f$ aplicando la desigualdad integral de Minkowski:
$$\|K_\Phi f\|_{L^2(dx)} = \left( \int_0^\infty \left| \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) \frac{du}{u} \right|^2 dx \right)^{1/2} \le \int_0^\infty |\Phi(u)| \left( \int_0^\infty \left| f\left(\frac{x}{u}\right) \right|^2 dx \right)^{1/2} \frac{du}{u}.$$
Para la integral interna respecto a $dx$, efectúase el cambio de variable lineal $w = x/u$, de modo que $dx = u \, dw$:
$$\int_0^\infty \left| f\left(\frac{x}{u}\right) \right|^2 dx = \int_0^\infty |f(w)|^2 u \, dw = u \|f\|_{L^2(dx)}^2.$$
Sustituyendo esta identidad en la estimación de la norma:
$$\|K_\Phi f\|_{L^2(dx)} \le \int_0^\infty |\Phi(u)| \cdot u^{1/2} \|f\|_{L^2(dx)} \, \frac{du}{u} = \|f\|_{L^2(dx)} \int_0^\infty |\Phi(u)| u^{-1/2} \, du = c_\Phi \|f\|_{L^2(dx)}.$$
Esto demuestra que $K_\Phi \in \mathcal{B}(\mathcal{H})$ y que $\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le c_\Phi$.

**Parte II: Equivalencia Unitaria e Intercambio de Integración.**  
Sea $f \in C_c^\infty(\mathbb{R}_+)$. La transformada isométrica de Mellin $\mathcal{M}_{1/2} f \in L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$ viene dada por
$$(\mathcal{M}_{1/2} f)(t) = \int_0^\infty x^{-1/2 - it} f(x) \, dx.$$
Evaluamos la transformada de Mellin de $(K_\Phi f)(x)$:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \int_0^\infty x^{-1/2 - it} \left( \int_0^\infty \Phi\left(\frac{x}{y}\right) f(y) \, \frac{dy}{y} \right) dx.$$
Para justificar la conmutación de las integrales mediante el Teorema de Fubini-Tonelli, verificamos la integrabilidad absoluta del núcleo de producto cruzado sobre $\mathbb{R}_+ \times \mathbb{R}_+$:
$$\int_0^\infty \int_0^\infty \left| x^{-1/2 - it} \Phi\left(\frac{x}{y}\right) f(y) \right| \frac{dy}{y} \, dx = \int_0^\infty |f(y)| \left( \int_0^\infty x^{-1/2} \left|\Phi\left(\frac{x}{y}\right)\right| dx \right) \frac{dy}{y}.$$
Efectuando $x = u y$ en la integral interna, tenemos $dx = y du$, por lo cual
$$\int_0^\infty x^{-1/2} \left|\Phi\left(\frac{x}{y}\right)\right| dx = \int_0^\infty (uy)^{-1/2} |\Phi(u)| y \, du = y^{1/2} \int_0^\infty |\Phi(u)| u^{-1/2} \, du = c_\Phi y^{1/2}.$$
Sustituyendo en la integral exterior:
$$c_\Phi \int_0^\infty |f(y)| y^{1/2} \frac{dy}{y} = c_\Phi \int_0^\infty |f(y)| y^{-1/2} \, dy < \infty,$$
la cual es finita por tener $f$ soporte compacto en $(0, \infty)$. En consecuencia, se satisface rigurosamente el Teorema de Fubini-Tonelli y es legítimo intercambiar el orden de integración:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \int_0^\infty f(y) \left( \int_0^\infty x^{-1/2 - it} \Phi\left(\frac{x}{y}\right) dx \right) \frac{dy}{y}.$$
Mediante la sustitución $x = u y$, $dx = y du$, la integral interna se transforma en:
$$\int_0^\infty (uy)^{-1/2 - it} \Phi(u) y \, du = y^{1/2 - it} \int_0^\infty u^{-1/2 - it} \Phi(u) \, du = y^{1/2 - it} m_\Phi(t).$$
Reinsertando este valor en la expresión anterior:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \int_0^\infty f(y) y^{1/2 - it} m_\Phi(t) \, \frac{dy}{y} = m_\Phi(t) \int_0^\infty y^{-1/2 - it} f(y) \, dy = m_\Phi(t) (\mathcal{M}_{1/2} f)(t).$$
Por densidad de $C_c^\infty(\mathbb{R}_+)$ en $\mathcal{H}$ y por acotación continua de $K_\Phi$ y de la isometría $\mathcal{M}_{1/2}$, la identidad $\mathcal{M}_{1/2} K_\Phi f = m_\Phi \cdot \mathcal{M}_{1/2} f$ se extiende a todo $f \in \mathcal{H}$. Por tanto, $\mathcal{M}_{1/2} K_\Phi \mathcal{M}_{1/2}^{-1} = M_{m_\Phi}$.

**Parte III: Autoadjunticidad.**  
Asumiendo la condición de simetría $\Phi(u^{-1}) = \overline{\Phi(u)}$, evaluamos el conjugado complejo del multiplicador $m_\Phi(t)$:
$$\overline{m_\Phi(t)} = \overline{\int_0^\infty u^{-1/2 - it} \Phi(u) \, du} = \int_0^\infty u^{-1/2 + it} \overline{\Phi(u)} \, du.$$
Realizando el cambio de variable $v = u^{-1}$, tenemos $u = v^{-1}$ y $du = -v^{-2} dv$:
$$\overline{m_\Phi(t)} = \int_0^\infty (v^{-1})^{-1/2 + it} \overline{\Phi(v^{-1})} v^{-2} \, dv = \int_0^\infty v^{1/2 - it} \Phi(v) v^{-2} \, dv = \int_0^\infty v^{-1/2 - it} \Phi(v) \, dv = m_\Phi(t).$$
Por consiguiente, $m_\Phi(t)$ toma únicamente valores reales para todo $t \in \mathbb{R}$. Puesto que $m_\Phi \in L^\infty(\mathbb{R})$ es una función real, el operador de multiplicación $M_{m_\Phi}$ es un operador lineal autoadjunto sobre $L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$. Puesto que la transformada de Mellin $\mathcal{M}_{1/2}$ es una isometría unitaria, $K_\Phi = \mathcal{M}_{1/2}^{-1} M_{m_\Phi} \mathcal{M}_{1/2}$ es autoadjunto en $\mathcal{H}$, cumpliendo $K_\Phi = K_\Phi^*$. Esto concluye la demostración del Teorema 3.1.

---

## 3.3 Decomposición Espectral y Medida Espectral del Operador

### Teorema 3.2 (Espectro Absolutamente Continuo y Resolución de la Identidad)
Sea $K_\Phi$ un operador de convolución de Mellin-Weil autoadjunto asociado a un núcleo $\Phi$ con $\Phi(u^{-1}) = \overline{\Phi(u)}$ y $c_\Phi < \infty$.

1. El espectro de $K_\Phi$ es puramente continuo y viene dado por la clausura de la imagen del multiplicador de Mellin:
   $$\sigma(K_\Phi) = \sigma_{ac}(K_\Phi) = \overline{\operatorname{Im}(m_\Phi)} = \left[ \inf_{t \in \mathbb{R}} m_\Phi(t), \; \sup_{t \in \mathbb{R}} m_\Phi(t) \right],$$
   poseyendo espectro puntual vacío ($\sigma_p(K_\Phi) = \emptyset$).
2. La familia proyectiva de la resolución de la identidad $\{E_\lambda\}_{\lambda \in \mathbb{R}}$ asociada a $K_\Phi$ en $\mathcal{H}$ está caracterizada por
   $$E_\lambda = \mathcal{M}_{1/2}^{-1} M_{\chi_{(-\infty, \lambda]} \circ m_\Phi} \mathcal{M}_{1/2},$$
   donde $\chi_{(-\infty, \lambda]}$ es la función indicatriz del intervalo $(-\infty, \lambda]$.

#### Demostración
Puesto que $K_\Phi$ es unitariamente equivalente al operador de multiplicación $M_{m_\Phi}$ en $L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$, sus propiedades espectrales son idénticas. El multiplicador $m_\Phi(t) = \int_0^\infty u^{-1/2 - it} \Phi(u) \, du$ es acotado y continuo en $\mathbb{R}$ por el Teorema de Convergencia Dominada.

El espectro de un operador de multiplicación por una función continua $m_\Phi$ sobre la medida de Lebesgue en $\mathbb{R}$ coincide con el rango esencial de $m_\Phi$, que al ser continua es la clausura de su imagen $\overline{m_\Phi(\mathbb{R})}$. Puesto que las preimágenes $m_\Phi^{-1}(\{\lambda\})$ de conjuntos unipuntuales poseen medida de Lebesgue nula a menos que $m_\Phi$ sea constante en un subconjunto de medida positiva, no existen valores propios con autovectores en $L^2(\mathbb{R})$, estableciendo que $\sigma_p(K_\Phi) = \emptyset$ y $\sigma(K_\Phi) = \sigma_{ac}(K_\Phi)$.

Por el teorema espectral para operadores de multiplicación, la medida espectral con valores de proyección del operador $M_{m_\Phi}$ viene dada por la multiplicación por la función característica del conjunto $m_\Phi^{-1}((-\infty, \lambda])$. Transportando estas proyecciones ortogonales mediante el operador unitario $\mathcal{M}_{1/2}^{-1}$, obtenemos la resolución de la identidad $E_\lambda$, la cual satisface la representación espectral
$$K_\Phi = \int_{\sigma(K_\Phi)} \lambda \, dE_\lambda.$$
Esto completa la demostración del Teorema 3.2. ◼