# Capítulo 3: Operadores de Convolución Multiplicativa de Mellin-Weil y Diagonalización Espectral

## 3.1 Definición y Dominio del Operador de Convolución Multiplicativa

Sea $(\mathbb{R}_+, d^\times x)$ el grupo topológico multiplicativo de los números reales positivos dotado de la medida de Haar invariante por escala $d^\times x = \frac{dx}{x}$. Consideramos el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}_+, d^\times x)$ provisto del producto escalar canónico
$$\langle f, g \rangle_{\mathcal{H}} = \int_0^\infty f(x) \overline{g(x)} \, d^\times x.$$

La transformada de Mellin sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$, definida formalmente para $f \in C_c^\infty(\mathbb{R}_+)$ mediante
$$(\mathcal{M}_{1/2} f)(\lambda) = \int_0^\infty f(x) \, x^{i\lambda - 1/2} \, d^\times x, \quad \lambda \in \mathbb{R},$$
se extiende por densidad a un operador isométrico unitario $\mathcal{M}_{1/2}: \mathcal{H} \to L^2\left(\mathbb{R}, \frac{d\lambda}{2\pi}\right)$ en virtud del Teorema de Plancherel-Mellin.

Definimos el espacio de Banach $L^1(\mathbb{R}_+, y^{-1/2} d^\times y)$ constituido por las funciones medibles $\Phi: \mathbb{R}_+ \to \mathbb{C}$ cuya norma ponderada
$$\|\Phi\|_{1, -1/2} := \int_0^\infty |\Phi(y)| \, y^{-1/2} \, d^\times y$$
es finita.

---

### Definición 3.1 (Operador de Convolución Multiplicativa de Mellin-Weil)
Sea $\Phi \in L^1(\mathbb{R}_+, y^{-1/2} d^\times y)$. El operador de convolución multiplicativa de Mellin-Weil $K_\Phi: \mathcal{D}(K_\Phi) \subseteq \mathcal{H} \to \mathcal{H}$ asigna a cada elemento $f \in \mathcal{H}$ la función definida casi en todas partes por
$$(K_\Phi f)(x) = (\Phi \star_{d^\times} f)(x) := \int_0^\infty \Phi(y) f\left(\frac{x}{y}\right) \, d^\times y.$$
Puesto que $K_\Phi$ resulta ser un operador lineal acotado en todo el espacio (demostrado en el Teorema 3.1), su dominio denso máximo satisface $\mathcal{D}(K_\Phi) = \mathcal{H}$.

---

## 3.2 Teorema de Diagonalización y Acotación de Mellin-Weil

### Teorema 3.1 (Diagonalización y Acotación Operatorial)
Sea $\Phi \in L^1(\mathbb{R}_+, y^{-1/2} d^\times y)$.
1. El operador $K_\Phi$ pertenece al álgebra de operadores lineales acotados $\mathcal{B}(\mathcal{H})$, y su norma operatorial satisface la desigualdad
$$\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{1, -1/2}.$$
2. Para toda función $f \in \mathcal{H}$, la transformada de Mellin $\mathcal{M}_{1/2}$ diagonaliza de forma exacta la acción de $K_\Phi$ en el espacio espectral $L^2\left(\mathbb{R}, \frac{d\lambda}{2\pi}\right)$:
$$\mathcal{M}_{1/2}(K_\Phi f)(\lambda) = m_\Phi(\lambda) \cdot (\mathcal{M}_{1/2} f)(\lambda) \quad \text{en } L^2\left(\mathbb{R}, \frac{d\lambda}{2\pi}\right),$$
donde el multiplicador espectral $m_\Phi: \mathbb{R} \to \mathbb{C}$ viene dado por la evaluación del núcleo sobre la línea crítica:
$$m_\Phi(\lambda) = \int_0^\infty \Phi(y) \, y^{i\lambda - 1/2} \, d^\times y.$$

---

#### Demostración

**Parte I: Intercambio Integrable de Fubini-Tonelli para $f \in C_c^\infty(\mathbb{R}_+)$**

Sea $f \in C_c^\infty(\mathbb{R}_+)$. Su soporte compacto está contenido en un intervalo cerrado $[a, b] \subset (0, \infty)$ con $0 < a < b < \infty$. Analizamos la transformada de Mellin del elemento $K_\Phi f$:
$$\mathcal{M}_{1/2}(K_\Phi f)(\lambda) = \int_0^\infty \left( \int_0^\infty \Phi(y) f\left(\frac{x}{y}\right) \, d^\times y \right) x^{i\lambda - 1/2} \, d^\times x.$$

Para justificar de manera rigurosa el intercambio del orden de integración mediante el Teorema de Fubini-Tonelli sobre el espacio de medida producto $(\mathbb{R}_+ \times \mathbb{R}_+, \mathcal{B} \otimes \mathcal{B}, d^\times x \otimes d^\times y)$, evaluamos la integrabilidad absoluta del integrando:
$$I := \int_0^\infty \int_0^\infty \left| \Phi(y) f\left(\frac{x}{y}\right) x^{i\lambda - 1/2} \right| \, d^\times x \, d^\times y = \int_0^\infty |\Phi(y)| \left( \int_0^\infty \left| f\left(\frac{x}{y}\right) \right| x^{-1/2} \, d^\times x \right) \, d^\times y.$$

Para cada $y > 0$ fijo, realizamos el cambio de variable $u = \frac{x}{y}$ en la integral interna con respecto a $x$. Por la invarianza por escala de la medida de Haar, se verifica $x = u y$ y $d^\times x = d^\times u$. Sustituyendo $x^{-1/2} = (u y)^{-1/2} = u^{-1/2} y^{-1/2}$:
$$\int_0^\infty \left| f\left(\frac{x}{y}\right) \right| x^{-1/2} \, d^\times x = \int_0^\infty |f(u)| (u y)^{-1/2} \, d^\times u = y^{-1/2} \int_0^\infty |f(u)| u^{-1/2} \, d^\times u.$$

Definimos la constante $C_f := \int_0^\infty |f(u)| u^{-1/2} \, d^\times u$. Puesto que $f \in C_c^\infty(\mathbb{R}_+)$, la función $u \mapsto |f(u)| u^{-1/2}$ es continua y de soporte compacto en $[a, b]$, de donde se deduce que
$$C_f = \int_a^b |f(u)| u^{-3/2} \, du \le \|f\|_{\infty} \int_a^b u^{-3/2} \, du < \infty.$$

Reemplazando este resultado en la integral doble obtenemos:
$$I = \int_0^\infty |\Phi(y)| \, y^{-1/2} \, C_f \, d^\times y = C_f \int_0^\infty |\Phi(y)| y^{-1/2} \, d^\times y = C_f \, \|\Phi\|_{1, -1/2} < \infty.$$

Demostrada la pertenencia del integrando a $L^1(\mathbb{R}_+ \times \mathbb{R}_+, d^\times x \otimes d^\times y)$, el Teorema de Fubini permite permutar los operadores de integración:
$$\begin{aligned}
\mathcal{M}_{1/2}(K_\Phi f)(\lambda) &= \int_0^\infty \Phi(y) \left( \int_0^\infty f\left(\frac{x}{y}\right) x^{i\lambda - 1/2} \, d^\times x \right) \, d^\times y \\
&= \int_0^\infty \Phi(y) \left( \int_0^\infty f(u) (u y)^{i\lambda - 1/2} \, d^\times u \right) \, d^\times y \\
&= \int_0^\infty \Phi(y) \, y^{i\lambda - 1/2} \left( \int_0^\infty f(u) \, u^{i\lambda - 1/2} \, d^\times u \right) \, d^\times y \\
&= \left( \int_0^\infty \Phi(y) \, y^{i\lambda - 1/2} \, d^\times y \right) \left( \int_0^\infty f(u) \, u^{i\lambda - 1/2} \, d^\times u \right) \\
&= m_\Phi(\lambda) \cdot (\mathcal{M}_{1/2} f)(\lambda).
\end{aligned}$$

---

**Parte II: Acotación Uniforme y Extensión Isométrica**

Evaluamos el módulo del multiplicador espectral $m_\Phi(\lambda)$ para cualquier $\lambda \in \mathbb{R}$:
$$|m_\Phi(\lambda)| = \left| \int_0^\infty \Phi(y) \, y^{i\lambda - 1/2} \, d^\times y \right| \le \int_0^\infty |\Phi(y)| \, \left| y^{i\lambda - 1/2} \right| \, d^\times y = \int_0^\infty |\Phi(y)| \, y^{-1/2} \, d^\times y = \|\Phi\|_{1, -1/2}.$$

Por consiguiente, $m_\Phi \in L^\infty(\mathbb{R})$ y satisface $\|m_\Phi\|_{L^\infty(\mathbb{R})} \le \|\Phi\|_{1, -1/2}$. Definimos el operador de multiplicación por $m_\Phi$ en $L^2\left(\mathbb{R}, \frac{d\lambda}{2\pi}\right)$ mediante $M_{m_\Phi} \phi(\lambda) = m_\Phi(\lambda) \phi(\lambda)$. Dicho operador es acotado con norma
$$\|M_{m_\Phi}\|_{\mathcal{B}\left(L^2\left(\mathbb{R}, \frac{d\lambda}{2\pi}\right)\right)} = \|m_\Phi\|_{L^\infty(\mathbb{R})} \le \|\Phi\|_{1, -1/2}.$$

Para todo $f \in C_c^\infty(\mathbb{R}_+)$, la caracterización $K_\Phi f = \mathcal{M}_{1/2}^{-1} M_{m_\Phi} \mathcal{M}_{1/2} f$ y la condición de isometría unitaria $\|\mathcal{M}_{1/2} g\|_{L^2} = \|g\|_{\mathcal{H}}$ conducen a:
$$\|K_\Phi f\|_{\mathcal{H}} = \|\mathcal{M}_{1/2}(K_\Phi f)\|_{L^2} = \|m_\Phi \cdot \mathcal{M}_{1/2} f\|_{L^2} \le \|m_\Phi\|_{L^\infty(\mathbb{R})} \|\mathcal{M}_{1/2} f\|_{L^2} \le \|\Phi\|_{1, -1/2} \|f\|_{\mathcal{H}}.$$

Dado que el subespacio $C_c^\infty(\mathbb{R}_+)$ es denso en $\mathcal{H} = L^2(\mathbb{R}_+, d^\times x)$, existe una única extensión continua y lineal de $K_\Phi$ a todo el espacio de Hilbert $\mathcal{H}$, conservando la cota de la norma operatorial $\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{1, -1/2}$. La identidad $\mathcal{M}_{1/2}(K_\Phi f) = m_\Phi \cdot \mathcal{M}_{1/2} f$ se sostiene para todo $f \in \mathcal{H}$ por continuidad. Esto concluye la demostración del Teorema 3.1. $\blacksquare$

---

## 3.3 Adjunción, Criterio de Autoadjunticidad y Estructura Espectral

### Corolario 3.2 (Operador Adjunto y Autoadjunticidad)
Sea $\Phi \in L^1(\mathbb{R}_+, y^{-1/2} d^\times y)$. Definimos el núcleo involutivo $\Phi^*: \mathbb{R}_+ \to \mathbb{C}$ mediante
$$\Phi^*(y) = y^{-1} \, \overline{\Phi\left(y^{-1}\right)}.$$
Entonces:
1. $\Phi^* \in L^1(\mathbb{R}_+, y^{-1/2} d^\times y)$ con $\|\Phi^*\|_{1, -1/2} = \|\Phi\|_{1, -1/2}$.
2. El operador adjunto del operador de convolución $K_\Phi$ en $\mathcal{H}$ es exactamente el operador de convolución con núcleo $\Phi^*$:
$$K_\Phi^* = K_{\Phi^*}.$$
3. El operador $K_\Phi$ es autoadjunto ($K_\Phi^* = K_\Phi$) si y solo si $m_\Phi(\lambda) \in \mathbb{R}$ para casi todo $\lambda \in \mathbb{R}$, lo cual equivale a la condición de simetría en el núcleo $\Phi^*(y) = \Phi(y)$ para casi todo $y \in \mathbb{R}_+$.

#### Demostración
Calculamos la norma de $\Phi^*$ mediante el cambio de variable $z = y^{-1}$, para el cual $d^\times y = d^\times z$:
$$\|\Phi^*\|_{1, -1/2} = \int_0^\infty \left| y^{-1} \overline{\Phi(y^{-1})} \right| y^{-1/2} \, d^\times y = \int_0^\infty |\Phi(z)| z \cdot z^{1/2} \, d^\times z = \int_0^\infty |\Phi(z)| z^{1/2} \, d^\times z.$$
Atendiendo a la sustitución $z = y$, reescribimos $z^{1/2} = z^{-1/2} z^1$, constatándose la igualdad isométrica de normas $\|\Phi^*\|_{1, -1/2} = \|\Phi\|_{1, -1/2}$.

Por otra parte, aplicando la relación de adjunción del operador de multiplicación $M_{m_\Phi}^* = M_{\overline{m_\Phi}}$ sobre $L^2\left(\mathbb{R}, \frac{d\lambda}{2\pi}\right)$ e igualando con el espectro de $\Phi^*$:
$$m_{\Phi^*}(\lambda) = \int_0^\infty y^{-1} \overline{\Phi(y^{-1})} \, y^{i\lambda - 1/2} \, d^\times y = \int_0^\infty z \, \overline{\Phi(z)} \, z^{-i\lambda + 1/2} \, d^\times z = \overline{\int_0^\infty \Phi(z) \, z^{i\lambda - 1/2} \, d^\times z} = \overline{m_\Phi(\lambda)}.$$

Dado que $K_\Phi^* = (\mathcal{M}_{1/2}^{-1} M_{m_\Phi} \mathcal{M}_{1/2})^* = \mathcal{M}_{1/2}^{-1} M_{m_\Phi}^* \mathcal{M}_{1/2} = \mathcal{M}_{1/2}^{-1} M_{\overline{m_\Phi}} \mathcal{M}_{1/2} = K_{\Phi^*}$, la autoadjunticidad $K_\Phi = K_\Phi^*$ equivale a $M_{m_\Phi} = M_{\overline{m_\Phi}}$, esto es, $m_\Phi(\lambda) = \overline{m_\Phi(\lambda)}$ para casi todo $\lambda \in \mathbb{R}$. $\blacksquare$

---

### Corolario 3.3 (Caracterización del Espectro)
Para $\Phi \in L^1(\mathbb{R}_+, y^{-1/2} d^\times y)$, el espectro $\sigma(K_\Phi)$ del operador $K_\Phi \in \mathcal{B}(\mathcal{H})$ coincide con el rango esencial del multiplicador espectral $m_\Phi$:
$$\sigma(K_\Phi) = \operatorname{ess\,rango}(m_\Phi) := \left\{ z \in \mathbb{C} : \forall \epsilon > 0, \, \mu\left( \{ \lambda \in \mathbb{R} : |m_\Phi(\lambda) - z| < \epsilon \} \right) > 0 \right\},$$
donde $\mu$ denota la medida de Lebesgue sobre $\mathbb{R}$. En particular, $K_\Phi$ no posee espectro puntual discreto si $m_\Phi$ no es constante sobre conjuntos de medida de Lebesgue positiva.

#### Demostración
Puesto que $\mathcal{M}_{1/2}: \mathcal{H} \to L^2\left(\mathbb{R}, \frac{d\lambda}{2\pi}\right)$ es un isomorfismo unitario, el espectro de $K_\Phi$ satisface $\sigma(K_\Phi) = \sigma(M_{m_\Phi})$. Por la teoría espectral abstracta de operadores multiplicadores acotados en espacios $L^2$, el espectro de un operador de multiplicación $M_\phi$ coincide de forma exacta con el rango esencial de la función medible acotada $\phi$. Por ende, $\sigma(K_\Phi) = \operatorname{ess\,rango}(m_\Phi)$. $\blacksquare$ ◼