# Capítulo 3: Operadores de Convolución Multiplicativa de Mellin-Weil y Diagonalización Espectral

## 3.1 El Álgebra de Convolución en el Espacio de Hilbert Haariano

Sea $\mathbb{R}_+ = (0, \infty)$ el grupo abeliano multiplicativo dotado de la medida de Haar $d^\times x = x^{-1} dx$. Consideramos el espacio de Hilbert canónico $\mathcal{H} = L^2(\mathbb{R}_+, d^\times x)$ con producto escalar
$$\langle f, g \rangle_{\mathcal{H}} = \int_0^\infty f(x) \overline{g(x)} \, \frac{dx}{x}.$$

Para cada función medible $\Phi \in L^1(\mathbb{R}_+, d^\times x)$, definimos formalmente el operador integral de convolución multiplicativa $K_\Phi$ que actúa sobre funciones medibles $f: \mathbb{R}_+ \to \mathbb{C}$ mediante
$$(K_\Phi f)(x) = (\Phi \star f)(x) := \int_0^\infty \Phi\left(\frac{x}{y}\right) f(y) \, \frac{dy}{y}.$$

Introducimos el símbolo multiplicativo de Mellin asociado a $\Phi$, denotado por $m_\Phi: \mathbb{R} \to \mathbb{C}$ y definido para cada $\lambda \in \mathbb{R}$ mediante la integral absolutamente convergente
$$m_\Phi(\lambda) = \int_0^\infty \Phi(u) u^{i\lambda} \, \frac{du}{u} = \sqrt{2\pi} \, (\mathcal{M}_{\frac{1}{2}} \Phi)(\lambda),$$
donde $\mathcal{M}_{\frac{1}{2}}: \mathcal{H} \to L^2(\mathbb{R}, d\lambda)$ es la transformada isométrica unitaria de Mellin sobre la línea crítica:
$$(\mathcal{M}_{\frac{1}{2}} f)(\lambda) = \frac{1}{\sqrt{2\pi}} \int_0^\infty f(x) x^{i\lambda} \, \frac{dx}{x}.$$

---

## 3.2 Teorema Fundamental de Diagonalización de Mellin-Weil

### Teorema 3.1 (Acotación, Diagonalización Unitaria y Autoadjunticidad)
Sea $\Phi \in L^1(\mathbb{R}_+, d^\times x)$.
1. El operador integral $K_\Phi$ se extiende de manera única a un operador acotado en $\mathcal{H}$, satisfaciendo la cota de norma $\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{L^1(\mathbb{R}_+, d^\times x)}$.
2. El operador $K_\Phi$ es diagonalizado unitariamente por la transformada de Mellin $\mathcal{M}_{\frac{1}{2}}$:
$$\mathcal{M}_{\frac{1}{2}} K_\Phi \mathcal{M}_{\frac{1}{2}}^{-1} = M_{m_\Phi},$$
donde $M_{m_\Phi}$ denota el operador de multiplicación espectral por la función acotada y continua $m_\Phi \in C_b(\mathbb{R}) \cap L^\infty(\mathbb{R})$ en el espacio de Hilbert $L^2(\mathbb{R}, d\lambda)$.
3. Si además el núcleo satisface la simetría hermitiana multiplicativa $\Phi(u^{-1}) = \overline{\Phi(u)}$ para casi todo $u \in \mathbb{R}_+$, entonces el multiplicador $m_\Phi(\lambda)$ es estrictamente real para todo $\lambda \in \mathbb{R}$, y en consecuencia $K_\Phi$ es un operador autoadjunto en $\mathcal{H}$:
$$K_\Phi^* = K_\Phi.$$

#### Demostración

**Parte I: Acotación en $\mathcal{H}$.**
Sean $f, g \in C_c^\infty(\mathbb{R}_+)$. Aplicando la desigualdad de Cauchy-Schwarz a la representación integral y utilizando la invariancia de Haar bajo el cambio de variable $x = u y$ (con $dx/x = du/u$), evaluamos la forma sesquilineal:
$$|\langle K_\Phi f, g \rangle_{\mathcal{H}}| \le \int_0^\infty \int_0^\infty |\Phi(x/y)| \cdot |f(y)| \cdot |g(x)| \, \frac{dy}{y} \, \frac{dx}{x}.$$
Efectuando la sustitución $u = x/y$, para la cual $x = u y$ y $dx/x = du/u$, y aplicando el teorema de Fubini-Tonelli para medidas positivas:
$$\int_0^\infty |\Phi(u)| \left( \int_0^\infty |f(y)| \cdot |g(uy)| \, \frac{dy}{y} \right) \frac{du}{u} \le \int_0^\infty |\Phi(u)| \|f\|_{\mathcal{H}} \|g(u \cdot)\|_{\mathcal{H}} \, \frac{du}{u}.$$
Dado que $\|g(u \cdot)\|_{\mathcal{H}} = \|g\|_{\mathcal{H}}$ por la invariancia por traslaciones multiplicativas de $d^\times y$, obtenemos:
$$|\langle K_\Phi f, g \rangle_{\mathcal{H}}| \le \|\Phi\|_{L^1(\mathbb{R}_+, d^\times u)} \|f\|_{\mathcal{H}} \|g\|_{\mathcal{H}}.$$
Por el teorema de representación de Riesz y la densidad de $C_c^\infty(\mathbb{R}_+)$ en $\mathcal{H}$, $K_\Phi$ se extiende unívocamente a un operador acotado en $\mathcal{H}$ con $\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{L^1(\mathbb{R}_+, d^\times x)}$.

**Parte II: Diagonalización Espectral Unitaria.**
Sea $f \in C_c^\infty(\mathbb{R}_+)$. Calculamos la transformada de Mellin de $K_\Phi f$:
$$(\mathcal{M}_{\frac{1}{2}} (K_\Phi f))(\lambda) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( \int_0^\infty \Phi\left(\frac{x}{y}\right) f(y) \, \frac{dy}{y} \right) x^{i\lambda} \, \frac{dx}{x}.$$
La función integrando $F(x, y) = \Phi(x/y) f(y) x^{i\lambda} x^{-1} y^{-1}$ satisface:
$$\int_0^\infty \int_0^\infty \left| \Phi\left(\frac{x}{y}\right) f(y) x^{i\lambda} \right| \frac{dy}{y} \, \frac{dx}{x} \le \|\Phi\|_{L^1(\mathbb{R}_+, d^\times x)} \|f\|_{L^1(\mathbb{R}_+, d^\times y)} < \infty.$$
En virtud del Teorema de Fubini, es lícito intercambiar el orden de integración:
$$(\mathcal{M}_{\frac{1}{2}} (K_\Phi f))(\lambda) = \frac{1}{\sqrt{2\pi}} \int_0^\infty f(y) \left( \int_0^\infty \Phi\left(\frac{x}{y}\right) x^{i\lambda} \, \frac{dx}{x} \right) \frac{dy}{y}.$$
Efectuando el cambio de variable geodésico-multiplicativo $u = x/y$ en la integral interna, tenemos $x = u y$ y $dx/x = du/u$. Por consiguiente:
$$\int_0^\infty \Phi\left(\frac{x}{y}\right) x^{i\lambda} \, \frac{dx}{x} = \int_0^\infty \Phi(u) (uy)^{i\lambda} \, \frac{du}{u} = y^{i\lambda} \int_0^\infty \Phi(u) u^{i\lambda} \, \frac{du}{u} = y^{i\lambda} m_\Phi(\lambda).$$
Sustituyendo este resultado en la expresión integral:
$$(\mathcal{M}_{\frac{1}{2}} (K_\Phi f))(\lambda) = m_\Phi(\lambda) \left( \frac{1}{\sqrt{2\pi}} \int_0^\infty f(y) y^{i\lambda} \, \frac{dy}{y} \right) = m_\Phi(\lambda) (\mathcal{M}_{\frac{1}{2}} f)(\lambda).$$
Por densidad de $C_c^\infty(\mathbb{R}_+)$ en $\mathcal{H}$ y acotación de ambos miembros, se concluye la identidad operatorial $\mathcal{M}_{\frac{1}{2}} K_\Phi \mathcal{M}_{\frac{1}{2}}^{-1} = M_{m_\Phi}$.

**Parte III: Autoadjunticidad.**
Bajo la hipótesis de simetría $\Phi(u^{-1}) = \overline{\Phi(u)}$, evaluamos el conjugado complejo de $m_\Phi(\lambda)$ para cualquier $\lambda \in \mathbb{R}$:
$$\overline{m_\Phi(\lambda)} = \int_0^\infty \overline{\Phi(u)} u^{-i\lambda} \, \frac{du}{u} = \int_0^\infty \Phi(u^{-1}) u^{-i\lambda} \, \frac{du}{u}.$$
Efectuando el cambio de variable $v = u^{-1}$, con $du/u = -dv/v$ y orientando los límites de integración:
$$\overline{m_\Phi(\lambda)} = \int_\infty^0 \Phi(v) v^{i\lambda} \left( -\frac{dv}{v} \right) = \int_0^\infty \Phi(v) v^{i\lambda} \, \frac{dv}{v} = m_\Phi(\lambda).$$
Por tanto, $m_\Phi(\lambda) \in \mathbb{R}$ para todo $\lambda \in \mathbb{R}$. Siendo $M_{m_\Phi}$ un operador de multiplicación por una función medible real acotada en $L^2(\mathbb{R}, d\lambda)$, $M_{m_\Phi}$ es formal y esencialmente autoadjunto: $M_{m_\Phi}^* = M_{m_\Phi}$. Dado que $\mathcal{M}_{\frac{1}{2}}$ es un isomorfismo unitario, se concluye:
$$K_\Phi^* = (\mathcal{M}_{\frac{1}{2}}^{-1} M_{m_\Phi} \mathcal{M}_{\frac{1}{2}})^* = \mathcal{M}_{\frac{1}{2}}^* M_{m_\Phi}^* (\mathcal{M}_{\frac{1}{2}}^{-1})^* = \mathcal{M}_{\frac{1}{2}}^{-1} M_{m_\Phi} \mathcal{M}_{\frac{1}{2}} = K_\Phi.$$
Esto concluye la demostración del Teorema 3.1. ◼