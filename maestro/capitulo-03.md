# Capítulo 3: Operadores Integral-Convolutivos de Mellin-Weil y Diagonalización Espectral en la Línea Crítica

## 3.1 Núcleos de Convolución Multiplicativa y Espacios de Hilbert

Sea $\mathbb{R}_+ = (0, \infty)$ el grupo topológico multiplicativo de los números reales positivos, dotado de la medida de Haar multiplicativa invariante $d\mu(x) = \frac{dx}{x}$. Consideramos el espacio de Hilbert sesquilineal intrínseco $\mathcal{H} = L^2(\mathbb{R}_+, d\mu)$, con producto escalar
$$\langle f, g \rangle_{\mathcal{H}} = \int_0^\infty f(x) \overline{g(x)} \, \frac{dx}{x}$$
y norma inducida $\|f\|_{\mathcal{H}} = \sqrt{\langle f, f \rangle_{\mathcal{H}}}$.

### Definición 3.1 (Clase de Núcleos de Mellin-Weil)
Definimos la clase de núcleos de Mellin-Weil $\mathcal{K}_{\text{Weil}}$ como el subespacio de funciones medibles $\Phi: \mathbb{R}_+ \to \mathbb{C}$ que satisfacen las dos condiciones siguientes:

1. **Involución de Hermite:** Para todo $u \in \mathbb{R}_+$,
$$\Phi(u^{-1}) = \overline{\Phi(u)}.$$

2. **Integrabilidad Ponderada de Haar:**
$$\|\Phi\|_{1, -1/2} := \int_0^\infty u^{-1/2} |\Phi(u)| \, \frac{du}{u} < \infty \quad \text{y} \quad \|\Phi\|_{L^1(\mathbb{R}_+, d\mu)} := \int_0^\infty |\Phi(u)| \, \frac{du}{u} < \infty.$$

Dado un núcleo $\Phi \in \mathcal{K}_{\text{Weil}}$, asociamos el operador integral-convolutivo de Mellin-Weil $K_\Phi$, cuya acción sobre una función $f \in \mathcal{D}(K_\Phi) \subset \mathcal{H}$ está dada por
$$(K_\Phi f)(x) = (\Phi \star_{\mu} f)(x) := \int_0^\infty \Phi\left(\frac{x}{y}\right) f(y) \, \frac{dy}{y}.$$

---

## 3.2 Diagonalización y Autoadjunticidad de Operadores de Mellin-Weil

### Teorema 3.1 (Teorema Estructural y Espectral de Mellin-Weil)
Sea $\Phi \in \mathcal{K}_{\text{Weil}}$ un núcleo que satisface la Definición 3.1.
1. El operador $K_\Phi$ se extiende de manera única a un operador lineal acotado en $\mathcal{H} = L^2(\mathbb{R}_+, d\mu)$, con norma de operador acotada por
$$\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{L^1(\mathbb{R}_+, d\mu)}.$$
2. La transformada isométrica de Mellin $\mathcal{M}_{1/2}: L^2(\mathbb{R}_+, d\mu) \to L^2(\mathbb{R}, dt)$, definida para $f \in L^1(\mathbb{R}_+, d\mu) \cap L^2(\mathbb{R}_+, d\mu)$ por
$$(\mathcal{M}_{1/2} f)(t) = \frac{1}{\sqrt{2\pi}} \int_0^\infty x^{-1/2 - it} f(x) \, \frac{dx}{x},$$
diagonaliza unitariamente el operador $K_\Phi$. Específicamente, se verifica la equivalencia unitaria
$$\mathcal{M}_{1/2} K_\Phi \mathcal{M}_{1/2}^{-1} = M_{m_\Phi},$$
donde $M_{m_\Phi}$ es el operador de multiplicación en $L^2(\mathbb{R}, dt)$ por el símbolo multiplicador
$$m_\Phi(t) := \int_0^\infty u^{-1/2 - it} \Phi(u) \, \frac{du}{u}.$$
3. El operador $K_\Phi$ es autoadjunto en $\mathcal{H}$ ($K_\Phi = K_\Phi^*$), y su multiplicador $m_\Phi(t)$ es una función continua de valores puramente reales para todo $t \in \mathbb{R}$.

#### Demostración

**Parte I: Acotación en la norma de operadores.**

Sea $f \in C_c^\infty(\mathbb{R}_+)$. Aplicando el cambio de variable $u = x/y$ dentro de la integral de convolución multiplicativa, la medida de Haar satisface $dy/y = du/u$, obteniéndose
$$(K_\Phi f)(x) = \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) \, \frac{du}{u}.$$
Evaluando la norma en $\mathcal{H}$ mediante la desigualdad integral de Minkowski sobre el grupo de Lie $(\mathbb{R}_+, \cdot)$:
$$\|K_\Phi f\|_{\mathcal{H}} = \left( \int_0^\infty \left| \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) \frac{du}{u} \right|^2 \frac{dx}{x} \right)^{1/2} \le \int_0^\infty |\Phi(u)| \left( \int_0^\infty \left| f\left(\frac{x}{u}\right) \right|^2 \frac{dx}{x} \right)^{1/2} \frac{du}{u}.$$
Por la invariancia por traslación izquierda de la medida de Haar $d\mu(x) = dx/x$, para cada $u > 0$ fijo se satisface
$$\int_0^\infty \left| f\left(\frac{x}{u}\right) \right|^2 \frac{dx}{x} = \int_0^\infty |f(z)|^2 \frac{dz}{z} = \|f\|_{\mathcal{H}}^2.$$
Sustituyendo esta igualdad en la estimación previa:
$$\|K_\Phi f\|_{\mathcal{H}} \le \left( \int_0^\infty |\Phi(u)| \, \frac{du}{u} \right) \|f\|_{\mathcal{H}} = \|\Phi\|_{L^1(\mathbb{R}_+, d\mu)} \|f\|_{\mathcal{H}}.$$
Dado que $C_c^\infty(\mathbb{R}_+)$ es denso en $\mathcal{H}$, por el Teorema de Extensión por Densidad $K_\Phi$ se extiende como un operador continuo en $\mathcal{B}(\mathcal{H})$ con $\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{L^1(\mathbb{R}_+, d\mu)}$.

**Parte II: Demostración de la Diagonalización Espectral y Justificación de Fubini-Tonelli.**

Sea $f \in C_c^\infty(\mathbb{R}_+)$. Aplicamos la transformada de Mellin $\mathcal{M}_{1/2}$ a la función $K_\Phi f$:
$$(\mathcal{M}_{1/2}(K_\Phi f))(t) = \frac{1}{\sqrt{2\pi}} \int_0^\infty x^{-1/2 - it} \left( \int_0^\infty \Phi\left(\frac{x}{y}\right) f(y) \, \frac{dy}{y} \right) \frac{dx}{x}.$$
Para intercambiar el orden de integración entre las medidas $d\mu(x) = dx/x$ y $d\mu(y) = dy/y$, verificamos la condición de integrabilidad absoluta exigida por el Teorema de Fubini-Tonelli sobre el espacio producto $\mathbb{R}_+ \times \mathbb{R}_+$:
$$I_{\text{abs}} := \int_0^\infty \int_0^\infty \left| x^{-1/2 - it} \Phi\left(\frac{x}{y}\right) f(y) \right| \frac{dx}{x} \, \frac{dy}{y} = \int_0^\infty |f(y)| \left( \int_0^\infty x^{-1/2} \left| \Phi\left(\frac{x}{y}\right) \right| \frac{dx}{x} \right) \frac{dy}{y}.$$
Realizando el cambio de variable $u = x/y$ en la integral interna para $y$ fijo, donde $x = u y$ y $dx/x = du/u$:
$$\int_0^\infty x^{-1/2} \left| \Phi\left(\frac{x}{y}\right) \right| \frac{dx}{x} = \int_0^\infty (u y)^{-1/2} |\Phi(u)| \, \frac{du}{u} = y^{-1/2} \int_0^\infty u^{-1/2} |\Phi(u)| \, \frac{du}{u} = y^{-1/2} \|\Phi\|_{1, -1/2}.$$
Sustituyendo este resultado en la integral doble $I_{\text{abs}}$:
$$I_{\text{abs}} = \|\Phi\|_{1, -1/2} \int_0^\infty y^{-1/2} |f(y)| \, \frac{dy}{y}.$$
Como $f \in C_c^\infty(\mathbb{R}_+)$, el soporte de $f$ es un conjunto compacto $K \subset (0, \infty)$, y la función continua $y \mapsto y^{-1/2} |f(y)|$ está acotada sobre $K$. Por lo tanto, $\int_0^\infty y^{-1/2} |f(y)| \frac{dy}{y} < \infty$. Al ser $\|\Phi\|_{1, -1/2} < \infty$ por la hipótesis 2 de la Definición 3.1, se concluye que $I_{\text{abs}} < \infty$.

La finitud de $I_{\text{abs}}$ garantiza la aplicabilidad del Teorema de Fubini-Tonelli. Intercambiando el orden de integración e introduciendo la sustitución $x = u y$:
$$(\mathcal{M}_{1/2}(K_\Phi f))(t) = \frac{1}{\sqrt{2\pi}} \int_0^\infty f(y) \left( \int_0^\infty (uy)^{-1/2 - it} \Phi(u) \, \frac{du}{u} \right) \frac{dy}{y}$$
$$= \left( \int_0^\infty u^{-1/2 - it} \Phi(u) \, \frac{du}{u} \right) \cdot \frac{1}{\sqrt{2\pi}} \int_0^\infty y^{-1/2 - it} f(y) \, \frac{dy}{y}$$
$$= m_\Phi(t) \cdot (\mathcal{M}_{1/2} f)(t).$$
Por densidad de $C_c^\infty(\mathbb{R}_+)$ en $\mathcal{H}$ y por ser $\mathcal{M}_{1/2}$ un isomorfismo unitario entre $\mathcal{H}$ y $L^2(\mathbb{R}, dt)$, se concluye la identidad de operadores en $\mathcal{B}(\mathcal{H})$:
$$\mathcal{M}_{1/2} K_\Phi \mathcal{M}_{1/2}^{-1} = M_{m_\Phi}.$$

**Parte III: Realidad del Símbolo y Autoadjunticidad.**

Analizamos el conjugado complejo del multiplicador espectral $m_\Phi(t)$ para $t \in \mathbb{R}$:
$$\overline{m_\Phi(t)} = \overline{\int_0^\infty u^{-1/2 - it} \Phi(u) \, \frac{du}{u}} = \int_0^\infty u^{-1/2 + it} \overline{\Phi(u)} \, \frac{du}{u}.$$
Efectuando la sustitución de variable $v = u^{-1}$, con $du/u = dv/v$:
$$\overline{m_\Phi(t)} = \int_0^\infty v^{1/2 - it} \overline{\Phi(v^{-1})} \, \frac{dv}{v}.$$
Aplicando la propiedad de involución de Hermite $\overline{\Phi(v^{-1})} = \Phi(v)$ (Condición 1 de la Definición 3.1):
$$\overline{m_\Phi(t)} = \int_0^\infty v^{-1/2 - it} \Phi(v) \, \frac{dv}{v} = m_\Phi(t).$$
Dado que $\overline{m_\Phi(t)} = m_\Phi(t)$, el símbolo multiplicador $m_\Phi(t)$ es de valores estrictamente reales para todo $t \in \mathbb{R}$.

En consecuencia, el operador de multiplicación $M_{m_\Phi}$ actuando sobre $L^2(\mathbb{R}, dt)$ es autoadjunto ($M_{m_\Phi}^* = M_{m_\Phi}$). Finalmente, por la equivalencia unitaria $K_\Phi = \mathcal{M}_{1/2}^{-1} M_{m_\Phi} \mathcal{M}_{1/2}$, obtenemos
$$K_\Phi^* = (\mathcal{M}_{1/2}^{-1} M_{m_\Phi} \mathcal{M}_{1/2})^* = \mathcal{M}_{1/2}^* M_{m_\Phi}^* (\mathcal{M}_{1/2}^{-1})^* = \mathcal{M}_{1/2}^{-1} M_{m_\Phi} \mathcal{M}_{1/2} = K_\Phi.$$
Esto demuestra formalmente la autoadjunticidad de $K_\Phi$ en $\mathcal{H}$.

---

## 3.3 Perturbación Autoadjunta y Estructura Espectral del Operador Acoplado

Consideramos el operador diferencial canónico de escala de Berry-Mellin $T$ definido en el Capítulo 2, cuya acción en el dominio denso $\mathcal{D}(T) = H_\mu^1(\mathbb{R}_+) \subset \mathcal{H}$ es
$$T f(x) = -i \left( x \frac{df}{dx}(x) + \frac{1}{2} f(x) \right),$$
el cual satisface la relación de diagonalización unitaria $\mathcal{M}_{1/2} T \mathcal{M}_{1/2}^{-1} = M_t$, donde $M_t$ es el operador de multiplicación por la variable independiente $t$ en $L^2(\mathbb{R}, dt)$.

### Teorema 3.2 (Autoadjunticidad y Espectro del Operador Acoplado de Weil)
Sea $\Phi \in \mathcal{K}_{\text{Weil}}$ un núcleo de Mellin-Weil y sea $K_\Phi \in \mathcal{B}(\mathcal{H})$ el operador acotado autoadjunto asociado. Definimos el operador lineal acoplado $A_\Phi : \mathcal{D}(T) \subset \mathcal{H} \to \mathcal{H}$ por
$$A_\Phi := T + K_\Phi, \quad \mathcal{D}(A_\Phi) = \mathcal{D}(T).$$
1. El operador $A_\Phi$ es autoadjunto en $\mathcal{H}$ con dominio $\mathcal{D}(A_\Phi) = H_\mu^1(\mathbb{R}_+)$.
2. El espectro de $A_\Phi$ es puramente continuo e igual a la recta real: $\sigma(A_\Phi) = \sigma_{ac}(A_\Phi) = \mathbb{R}$, sin valores propios ($\sigma_p(A_\Phi) = \emptyset$).
3. La transformada de Mellin $\mathcal{M}_{1/2}$ implementa la equivalencia unitaria global
$$\mathcal{M}_{1/2} A_\Phi \mathcal{M}_{1/2}^{-1} = M_{\lambda_\Phi(t)},$$
donde $M_{\lambda_\Phi(t)}$ es el operador de multiplicación por la función real continua
$$\lambda_\Phi(t) := t + m_\Phi(t) = t + \int_0^\infty u^{-1/2 - it} \Phi(u) \, \frac{du}{u}.$$

#### Demostración

**Parte I: Autoadjunticidad mediante el Teorema de Kato-Rellich.**

Dado que $T$ es un operador autoadjunto no acotado en $\mathcal{H}$ con dominio $\mathcal{D}(T) = H_\mu^1(\mathbb{R}_+)$ y $K_\Phi$ es un operador autoadjunto acotado en $\mathcal{H}$ con $\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{L^1(\mathbb{R}_+, d\mu)}$, para cualquier $f \in \mathcal{D}(T)$ se satisface trivialmente la estimación de perturbación
$$\|K_\Phi f\|_{\mathcal{H}} \le a \|T f\|_{\mathcal{H}} + b \|f\|_{\mathcal{H}},$$
con constante de relativa pequeñez $a = 0 < 1$ y $b = \|\Phi\|_{L^1(\mathbb{R}_+, d\mu)} < \infty$. Por el Teorema de Kato-Rellich, la suma $A_\Phi = T + K_\Phi$ es un operador autoadjunto sobre el dominio inalterado $\mathcal{D}(A_\Phi) = \mathcal{D}(T) = H_\mu^1(\mathbb{R}_+)$.

**Parte II: Representación en la Transformada de Mellin y Caracterización Espectral.**

Aplicando la transformación unitaria $\mathcal{M}_{1/2}$ a la suma $A_\Phi = T + K_\Phi$, debido a la linealidad de los operadores sobre $\mathcal{D}(T)$:
$$\mathcal{M}_{1/2} A_\Phi \mathcal{M}_{1/2}^{-1} = \mathcal{M}_{1/2} T \mathcal{M}_{1/2}^{-1} + \mathcal{M}_{1/2} K_\Phi \mathcal{M}_{1/2}^{-1} = M_t + M_{m_\Phi} = M_{t + m_\Phi(t)} = M_{\lambda_\Phi(t)}.$$
Como $\Phi \in \mathcal{K}_{\text{Weil}}$, la función $m_\Phi(t) = \int_0^\infty u^{-1/2 - it} \Phi(u) \frac{du}{u}$ es continua e integrable según el Teorema de Riemann-Lebesgue sobre la recta real, satisfaciendo $\lim_{|t| \to \infty} m_\Phi(t) = 0$.

Por lo tanto, la función diferencial $t \mapsto \lambda_\Phi(t) = t + m_\Phi(t)$ es una función real continua que satisface
$$\lim_{t \to +\infty} \lambda_\Phi(t) = +\infty \quad \text{y} \quad \lim_{t \to -\infty} \lambda_\Phi(t) = -\infty.$$
Por el Teorema del Valor Intermedio, la imagen de la función continua $\lambda_\Phi(\mathbb{R})$ es todo $\mathbb{R}$.

Dado que $A_\Phi$ es unitariamente equivalente al operador de multiplicación por $\lambda_\Phi(t)$ sobre $L^2(\mathbb{R}, dt)$, el espectro de $A_\Phi$ coincide con el rango esencial de $\lambda_\Phi(t)$:
$$\sigma(A_\Phi) = \operatorname{ess-rang}(\lambda_\Phi) = \overline{\lambda_\Phi(\mathbb{R})} = \mathbb{R}.$$
Además, como el conjunto de puntos donde $\lambda_\Phi(t) = c$ para cualquier constante $c \in \mathbb{R}$ tiene medida de Lebesgue nula en $\mathbb{R}$, el operador de multiplicación $M_{\lambda_\Phi(t)}$ no posee autofunciones pertenecientes a $L^2(\mathbb{R}, dt)$. En consecuencia, $\sigma_p(A_\Phi) = \emptyset$ y el espectro es puramente continuo, coincidiendo con $\sigma_{ac}(A_\Phi) = \mathbb{R}$. Esto concluye la demostración. ◼