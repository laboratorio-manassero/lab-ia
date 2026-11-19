# Capítulo 3: Operadores de Convolución Multiplicativa y Diagonalización Espectral de Mellin-Weil

## 3.1 Marcos Operatoriales sobre el Grupo Multiplicativo

Sea $\mathbb{R}_+ = (0, \infty)$ el grupo topológico multiplicativo de los números reales positivos dotado de la medida de Haar invariante por escala $d^\times x = \frac{dx}{x}$. Denotamos por $\mathcal{H} := L^2(\mathbb{R}_+, d^\times x)$ el espacio de Hilbert sesquilineal equipado con el producto escalar canónico
$$\langle f, g \rangle_{\mathcal{H}} = \int_0^\infty f(x) \overline{g(x)} \, d^\times x,$$
y la norma asociada $\|f\|_{\mathcal{H}} = \sqrt{\langle f, f \rangle_{\mathcal{H}}}$.

Para un núcleo medible $\Phi: \mathbb{R}_+ \to \mathbb{C}$ que pertenece al espacio de Banach ponderado $L^1(\mathbb{R}_+, x^{1/2} d^\times x)$, definido mediante la norma
$$\|\Phi\|_{L^1(\mathbb{R}_+, x^{1/2} d^\times x)} := \int_0^\infty |\Phi(x)| x^{1/2} \, d^\times x = \int_0^\infty |\Phi(x)| x^{-1/2} \, dx < \infty,$$
definimos el operador de convolución multiplicativa $K_\Phi$ actuando sobre $f \in \mathcal{H}$ mediante la integral de Haar
$$(K_\Phi f)(x) := (\Phi \star f)(x) = \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) \, d^\times u.$$

El dominio del operador $K_\Phi$ se define axiomáticamente como
$$\mathcal{D}(K_\Phi) := \left\{ f \in \mathcal{H} : \int_0^\infty \left| \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) d^\times u \right|^2 d^\times x < \infty \right\}.$$
Dado que $\Phi \in L^1(\mathbb{R}_+, x^{1/2} d^\times x)$, se demostrará que $\mathcal{D}(K_\Phi) = \mathcal{H}$, convirtiendo a $K_\Phi$ en un operador lineal acotado en todo el espacio de Hilbert. Para núcleos no pertenecientes a este espacio ponderado, $K_\Phi$ se define sobre el subespacio denso $\mathcal{D}(K_\Phi) \subset \mathcal{H}$ constituido por las funciones de prueba $C_c^\infty(\mathbb{R}_+)$.

Definimos la transformada de Mellin isométrica $\mathcal{M}_{1/2}: \mathcal{H} \to L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$ en el eje crítico $\operatorname{Re}(s) = \frac{1}{2}$ como el isomorfismo unitario obtenido mediante la extensión en norma de la operación sobre $C_c^\infty(\mathbb{R}_+)$:
$$(\mathcal{M}_{1/2} f)(t) := \int_0^\infty f(x) \, x^{1/2 - it} \, d^\times x = \int_0^\infty f(x) x^{-1/2 - it} \, dx.$$

Por el Teorema de Plancherel-Mellin, $\mathcal{M}_{1/2}$ satisface la identidad isométrica para todo $f \in \mathcal{H}$:
$$\|f\|_{\mathcal{H}}^2 = \int_0^\infty |f(x)|^2 \, d^\times x = \int_{-\infty}^\infty |(\mathcal{M}_{1/2} f)(t)|^2 \, \frac{dt}{2\pi} = \|\mathcal{M}_{1/2} f\|_{L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)}^2.$$

---

## 3.2 Teorema de Diagonalización de Mellin-Weil

### Teorema 3.1 (Teorema de Diagonalización y Representación Espectral de Mellin-Weil)
Sea $\Phi: \mathbb{R}_+ \to \mathbb{C}$ un núcleo medible tal que $\Phi \in L^1(\mathbb{R}_+, x^{1/2} d^\times x)$.
1. El operador $K_\Phi$ es un operador lineal acotado en $\mathcal{H}$, es decir, $K_\Phi \in \mathcal{B}(\mathcal{H})$, con dominio $\mathcal{D}(K_\Phi) = \mathcal{H}$ y cota operatorial
$$\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{L^1(\mathbb{R}_+, x^{1/2} d^\times x)}.$$
2. La transformada de Mellin $\mathcal{M}_{1/2}$ diagonaliza unitariamente al operador $K_\Phi$. Para toda $f \in \mathcal{H}$, se verifica la identidad espectral en $L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = m_\Phi(t) \cdot (\mathcal{M}_{1/2} f)(t) \quad \text{casi en todas partes } t \in \mathbb{R},$$
donde el multiplicador espectral $m_\Phi: \mathbb{R} \to \mathbb{C}$ es la transformada de Mellin del núcleo $\Phi$ sobre la línea crítica:
$$m_\Phi(t) := (\mathcal{M}_{1/2} \Phi)(t) = \int_0^\infty \Phi(u) u^{1/2 - it} \, d^\times u.$$

#### Demostración

**Parte I: Intercambio de Integrales y Factorización de Mellin**  
Sea $f \in C_c^\infty(\mathbb{R}_+)$. Evaluamos la transformada de Mellin de la convolución $K_\Phi f$:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \int_0^\infty \left( \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) d^\times u \right) x^{1/2 - it} \, d^\times x.$$

Para justificar la conmutación del orden de integración mediante el Teorema de Fubini-Tonelli, analizamos la integrabilidad absoluta del integrando en el espacio producto $\mathbb{R}_+ \times \mathbb{R}_+$ con respecto a la medida de producto $d^\times u \otimes d^\times x$:
$$I_{\text{abs}} := \int_0^\infty \int_0^\infty |\Phi(u)| \left| f\left(\frac{x}{u}\right) \right| x^{1/2} \, d^\times u \, d^\times x.$$

Efectuamos el cambio de variables biyectivo $(u, x) \mapsto (u, y)$ definido por $y = x/u$. Dado que la medida de Haar es invariante por escala ($d^\times x = d^\times y$) y $x^{1/2} = (uy)^{1/2} = u^{1/2} y^{1/2}$, la integral del valor absoluto se factoriza exactamente en el producto de dos integrales unidimensionales independientes:
$$I_{\text{abs}} = \int_0^\infty \int_0^\infty |\Phi(u)| |f(y)| u^{1/2} y^{1/2} \, d^\times u \, d^\times y = \left( \int_0^\infty |\Phi(u)| u^{1/2} \, d^\times u \right) \left( \int_0^\infty |f(y)| y^{1/2} \, d^\times y \right).$$

Por hipótesis, $\Phi \in L^1(\mathbb{R}_+, u^{1/2} d^\times u)$, de modo que $\int_0^\infty |\Phi(u)| u^{1/2} d^\times u = \|\Phi\|_{L^1(\mathbb{R}_+, u^{1/2} d^\times u)} < \infty$. Por su parte, la función $f \in C_c^\infty(\mathbb{R}_+)$ tiene soporte compacto continuo $K \subset (0, \infty)$, lo cual implica directamente que $\int_0^\infty |f(y)| y^{1/2} d^\times y < \infty$. En consecuencia, $I_{\text{abs}} < \infty$.

Demostrada la integrabilidad absoluta, la aplicación del Teorema de Fubini-Tonelli garantiza la validez de la permuta del orden de integración:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \int_0^\infty \Phi(u) \left( \int_0^\infty f\left(\frac{x}{u}\right) x^{1/2 - it} \, d^\times x \right) d^\times u.$$

En la integral interna con respecto a $x$, aplicamos nuevamente la sustitución $x = u y$, teniendo $d^\times x = d^\times y$:
$$\int_0^\infty f\left(\frac{x}{u}\right) x^{1/2 - it} \, d^\times x = \int_0^\infty f(y) (u y)^{1/2 - it} \, d^\times y = u^{1/2 - it} \int_0^\infty f(y) y^{1/2 - it} \, d^\times y = u^{1/2 - it} (\mathcal{M}_{1/2} f)(t).$$

Sustituyendo esta identidad en la integral externa respecto a $u$, obtenemos:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \int_0^\infty \Phi(u) u^{1/2 - it} (\mathcal{M}_{1/2} f)(t) \, d^\times u = \left( \int_0^\infty \Phi(u) u^{1/2 - it} d^\times u \right) (\mathcal{M}_{1/2} f)(t) = m_\Phi(t) (\mathcal{M}_{1/2} f)(t).$$

**Parte II: Acotación del Multiplicador Espectral y del Operador en $\mathcal{H}$**  
Para todo $t \in \mathbb{R}$, acotamos el multiplicador espectral $m_\Phi(t)$:
$$|m_\Phi(t)| = \left| \int_0^\infty \Phi(u) u^{1/2 - it} \, d^\times u \right| \le \int_0^\infty |\Phi(u)| \left| u^{1/2 - it} \right| \, d^\times u = \int_0^\infty |\Phi(u)| u^{1/2} \, d^\times u = \|\Phi\|_{L^1(\mathbb{R}_+, u^{1/2} d^\times u)}.$$

Por lo tanto, $m_\Phi \in L^\infty(\mathbb{R})$ y su norma en la norma esencial satisface $\|m_\Phi\|_{L^\infty(\mathbb{R})} \le \|\Phi\|_{L^1(\mathbb{R}_+, u^{1/2} d^\times u)}$.

Usando la isometría unitaria de la transformada de Mellin $\mathcal{M}_{1/2}: \mathcal{H} \to L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$, evaluamos la norma de $K_\Phi f$ para $f \in C_c^\infty(\mathbb{R}_+)$:
$$\|K_\Phi f\|_{\mathcal{H}} = \|\mathcal{M}_{1/2}(K_\Phi f)\|_{L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)} = \|m_\Phi \cdot \mathcal{M}_{1/2} f\|_{L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)} \le \|m_\Phi\|_{L^\infty(\mathbb{R})} \|\mathcal{M}_{1/2} f\|_{L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)} = \|m_\Phi\|_{L^\infty(\mathbb{R})} \|f\|_{\mathcal{H}}.$$

Por consiguiente:
$$\|K_\Phi f\|_{\mathcal{H}} \le \|\Phi\|_{L^1(\mathbb{R}_+, u^{1/2} d^\times u)} \|f\|_{\mathcal{H}} \quad \forall f \in C_c^\infty(\mathbb{R}_+).$$

Dado que $C_c^\infty(\mathbb{R}_+)$ es un subespacio denso en $\mathcal{H}$, el operador lineal $K_\Phi$ se extiende de manera única a un operador lineal acotado en todo el espacio de Hilbert $\mathcal{H}$, satisfaciendo $\mathcal{D}(K_\Phi) = \mathcal{H}$ y la cota de norma $\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{L^1(\mathbb{R}_+, u^{1/2} d^\times u)}$. Por continuidad, la relación de conmutación y multiplicidad espectral $\mathcal{M}_{1/2}(K_\Phi f)(t) = m_\Phi(t) (\mathcal{M}_{1/2} f)(t)$ se verifica para todo $f \in \mathcal{H}$ casi en todas partes $t \in \mathbb{R}$.

Esto completa la demostración del Teorema 3.1. ◼

---

## 3.3 Propiedades Espectrales y Autoajusticidad del Operador de Convolución

### Teorema 3.2 (Estructura Espectral, Adjunto y Operador Autoadjunto)
Sea $\Phi \in L^1(\mathbb{R}_+, x^{1/2} d^\times x)$ y sea $K_\Phi \in \mathcal{B}(\mathcal{H})$ el operador definido en la Sección 3.1.

1. **Operador Adjunto:** El operador adjunto $K_\Phi^* \in \mathcal{B}(\mathcal{H})$ es también un operador de convolución multiplicativa, $K_\Phi^* = K_{\tilde{\Phi}}$, cuyo núcleo $\tilde{\Phi}$ está dado por
$$\tilde{\Phi}(x) := x \overline{\Phi\left(\frac{1}{x}\right)}.$$
2. **Criterio de Autoadjunticidad:** El operador $K_\Phi$ es autoadjunto en $\mathcal{H}$ si y solo si el multiplicador de Mellin $m_\Phi(t)$ es una función real para casi todo $t \in \mathbb{R}$, lo cual equivale a la relación de simetría puntual del núcleo
$$\Phi(x) = x \overline{\Phi\left(\frac{1}{x}\right)} \quad \text{casi en todas partes } x \in \mathbb{R}_+.$$
3. **Espectro y Norma Operatoriales Exactos:** La norma del operador $K_\Phi$ y su espectro $\sigma(K_\Phi) \subset \mathbb{C}$ están caracterizados por
$$\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} = \|m_\Phi\|_{L^\infty(\mathbb{R})},$$
$$\sigma(K_\Phi) = \overline{\operatorname{ess\,rango}(m_\Phi)} = \left\{ z \in \mathbb{C} : \forall \epsilon > 0, \, \mu_{\operatorname{Leb}}\left(\{ t \in \mathbb{R} : |m_\Phi(t) - z| < \epsilon \}\right) > 0 \right\}.$$

#### Demostración

**Parte I: Derivación del Operador Adjunto**  
Sean $f, g \in C_c^\infty(\mathbb{R}_+)$. Usando la definición de la integral de Haar y el Teorema de Fubini:
$$\langle K_\Phi f, g \rangle_{\mathcal{H}} = \int_0^\infty \left( \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) d^\times u \right) \overline{g(x)} \, d^\times x = \int_0^\infty \Phi(u) \left( \int_0^\infty f\left(\frac{x}{u}\right) \overline{g(x)} \, d^\times x \right) d^\times u.$$

Efectuando el cambio de variable $y = x/u$, observamos que $x = u y$ y $d^\times x = d^\times y$:
$$\int_0^\infty f\left(\frac{x}{u}\right) \overline{g(x)} \, d^\times x = \int_0^\infty f(y) \overline{g(u y)} \, d^\times y.$$

Sustituyendo y reordenando las integrales:
$$\langle K_\Phi f, g \rangle_{\mathcal{H}} = \int_0^\infty f(y) \left( \int_0^\infty \Phi(u) \overline{g(u y)} \, d^\times u \right) d^\times y.$$

Realizamos el cambio de variable $v = 1/u$ en la integral interna de Haar, donde $d^\times u = d^\times v$:
$$\int_0^\infty \Phi(u) \overline{g(u y)} \, d^\times u = \int_0^\infty \Phi\left(\frac{1}{v}\right) \overline{g\left(\frac{y}{v}\right)} \, d^\times v.$$

Por ende, el término adjunto se expresa como:
$$\langle K_\Phi f, g \rangle_{\mathcal{H}} = \int_0^\infty f(y) \overline{ \left( \int_0^\infty \overline{\Phi\left(\frac{1}{v}\right)} g\left(\frac{y}{v}\right) d^\times v \right) } d^\times y = \langle f, K_\Psi g \rangle_{\mathcal{H}},$$
donde el núcleo del operador adjunto $\Psi(v) = \overline{\Phi(1/v)}$. Para que la convolución coincida con el peso normalizado sobre la transformada de Mellin $m_{\tilde{\Phi}}(t) = \overline{m_\Phi(t)}$, calculamos:
$$m_{\tilde{\Phi}}(t) = \int_0^\infty \tilde{\Phi}(x) x^{1/2 - it} d^\times x = \int_0^\infty x \overline{\Phi\left(\frac{1}{x}\right)} x^{1/2 - it} \, d^\times x.$$

Haciendo $u = 1/x$, con $d^\times x = d^\times u$:
$$m_{\tilde{\Phi}}(t) = \int_0^\infty u^{-1} \overline{\Phi(u)} u^{-1/2 + it} \, d^\times u = \int_0^\infty \overline{\Phi(u)} u^{-1/2 + it} \, d^\times u = \overline{ \int_0^\infty \Phi(u) u^{1/2 - it} d^\times u } = \overline{m_\Phi(t)}.$$

Así, $K_\Phi^* = K_{\tilde{\Phi}}$ con $\tilde{\Phi}(x) = x \overline{\Phi(1/x)}$.

**Parte II: Caracterización Espectral**  
Por la equivalencia unitaria $K_\Phi = \mathcal{M}_{1/2}^{-1} M_{m_\Phi} \mathcal{M}_{1/2}$, donde $M_{m_\Phi}$ es el operador de multiplicación por $m_\Phi$ en $L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$, la teoría espectral de operadores de multiplicación en espacios $L^2$ implica directamente que:
1. $K_\Phi^* = K_\Phi \iff M_{m_\Phi}^* = M_{m_\Phi} \iff \overline{m_\Phi(t)} = m_\Phi(t)$ casi en todas partes, lo cual equivale a $\tilde{\Phi}(x) = \Phi(x)$ c.e.p.
2. $\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} = \|M_{m_\Phi}\|_{\mathcal{B}(L^2)} = \|m_\Phi\|_{L^\infty(\mathbb{R})}$.
3. $\sigma(K_\Phi) = \sigma(M_{m_\Phi}) = \overline{\operatorname{ess\,rango}(m_\Phi)}$.

La demostración del Teorema 3.2 concluye íntegramente. ◼