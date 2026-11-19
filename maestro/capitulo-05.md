# Capítulo 5: Diagonalización de Mellin-Weil y la Estructura Espectral de los Operadores de Convolución Multiplicativa

## 5.1 Operadores de Convolución Multiplicativa sobre el Espacio de Hilbert $\mathcal{H}$

Sea $\mathbb{R}_+ = (0, \infty)$ el grupo abeliano localmente compacto bajo la multiplicación ordinaria, equipado con la medida de Haar multiplicativa invariante por escala
$$d^\times x = \frac{dx}{x}.$$

Definimos el espacio de Hilbert $\mathcal{H} := L^2(\mathbb{R}_+, d^\times x)$ dotado del producto escalar sesquilineal
$$\langle f, g \rangle_{\mathcal{H}} = \int_0^\infty f(x) \overline{g(x)} \, d^\times x = \int_0^\infty f(x) \overline{g(x)} \, \frac{dx}{x}, \quad \forall f, g \in \mathcal{H},$$
y la norma asociada $\|f\|_{\mathcal{H}} = \sqrt{\langle f, f \rangle_{\mathcal{H}}}$.

Recordemos que la transformada isométrica de Mellin $\mathcal{M}_{1/2}: \mathcal{H} \to L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$, definida inicialmente para $f \in C_c^\infty(\mathbb{R}_+)$ por
$$(\mathcal{M}_{1/2} f)(t) = \int_0^\infty x^{-\frac{1}{2} - it} f(x) \, d^\times x,$$
se extiende de manera única, por el Teorema de Plancherel-Mellin, a un isomorfismo unitario de espacios de Hilbert que satisface $\|\mathcal{M}_{1/2} f\|_{L^2(\mathbb{R})} = \|f\|_{\mathcal{H}}$.

Sea $L^1_w(\mathbb{R}_+)$ el espacio de Banach de funciones medibles $\Phi: \mathbb{R}_+ \to \mathbb{C}$ integrables respecto a la medida ponderada $(1 + u^{-1/2}) d^\times u$, es decir,
$$\|\Phi\|_{L^1_w} := \int_0^\infty |\Phi(u)| (1 + u^{-1/2}) \, d^\times u < \infty.$$

Para cada núcleo $\Phi \in L^1_w(\mathbb{R}_+)$, asociamos el operador de convolución multiplicativa $K_\Phi$ definido formalmente para $f \in \mathcal{H}$ por
$$(K_\Phi f)(x) = (\Phi \star_{\text{mult}} f)(x) := \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) \, d^\times u = \int_0^\infty \Phi\left(\frac{x}{y}\right) f(y) \, d^\times y.$$

### Definición 5.1 (Dominio Maximal de Operadores de Convolución)
Para un núcleo general $\Phi \in L^1_w(\mathbb{R}_+)$, se define el dominio del operador $K_\Phi$ como
$$\mathcal{D}(K_\Phi) = \left\{ f \in \mathcal{H} \;\middle|\; \int_0^\infty \left| \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) d^\times u \right|^2 d^\times x < \infty \right\}.$$
Puesto que $\Phi \in L^1_w(\mathbb{R}_+)$ implica que $\Phi \in L^1(\mathbb{R}_+, d^\times u)$, demostraremos a continuación que el operador $K_\Phi$ es acotado en todo $\mathcal{H}$, de modo que el dominio es maximal y coincide con $\mathcal{D}(K_\Phi) = \mathcal{H}$.

---

## 5.2 El Teorema Fundamental de Diagonalización de Mellin-Weil

### Teorema 5.1 (Teorema de Diagonalización de Mellin-Weil)
Sea $\Phi \in L^1_w(\mathbb{R}_+)$.
1. **Acotación y Dominio:** El operador $K_\Phi$ es un operador lineal acotado en $\mathcal{H}$, es decir, $K_\Phi \in \mathcal{B}(\mathcal{H})$ con dominio denso $\mathcal{D}(K_\Phi) = \mathcal{H}$, y su norma de operador satisface la cota
   $$\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \int_0^\infty |\Phi(u)| \, d^\times u.$$
2. **Diagonalización Unitaria:** Bajo la transformación isométrica de Mellin $\mathcal{M}_{1/2}: \mathcal{H} \to L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$, el operador $K_\Phi$ es unitariamente equivalente al operador de multiplicación $M_{m_\Phi}$ por la función multiplicadora $m_\Phi \in C_b(\mathbb{R})$, definida por
   $$m_\Phi(t) = (\mathcal{M}_{1/2} \Phi)(t) = \int_0^\infty u^{-\frac{1}{2} - it} \Phi(u) \, d^\times u.$$
   Específicamente, para todo $f \in \mathcal{H}$, se cumple la identidad
   $$\mathcal{M}_{1/2}(K_\Phi f)(t) = m_\Phi(t) \cdot (\mathcal{M}_{1/2} f)(t) \quad \text{casi en todas partes en } \mathbb{R}.$$
3. **Caracterización de Autoadjunticidad:** El operador $K_\Phi$ es autoadjunto en $\mathcal{H}$ ($K_\Phi = K_\Phi^*$) si y solo si el multiplicador de Mellin $m_\Phi(t)$ es real casi en todas partes sobre $\mathbb{R}$, lo cual equivale puntualmente a la condición de simetría sobre el núcleo:
   $$\Phi(x^{-1}) = x \cdot \overline{\Phi(x)} \quad \text{casi en todas partes en } \mathbb{R}_+.$$

---

### Demostración Rigurosa del Teorema 5.1

#### Parte I: Acotación de Norma y Dominio Maximal
Sea $f \in \mathcal{H} = L^2(\mathbb{R}_+, d^\times x)$. Evaluamos la norma de $K_\Phi f$ en $\mathcal{H}$:
$$\|K_\Phi f\|_{\mathcal{H}} = \left( \int_0^\infty \left| \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) d^\times u \right|^2 d^\times x \right)^{1/2}.$$

Aplicando la desigualdad integral de Minkowski para la medida $d^\times x$:
$$\|K_\Phi f\|_{\mathcal{H}} \le \int_0^\infty \left( \int_0^\infty \left| \Phi(u) f\left(\frac{x}{u}\right) \right|^2 d^\times x \right)^{1/2} d^\times u = \int_0^\infty |\Phi(u)| \left( \int_0^\infty \left| f\left(\frac{x}{u}\right) \right|^2 d^\times x \right)^{1/2} d^\times u.$$

Efectuando el cambio de variable $y = x/u$ en la integral interna sobre $x$, notando que $d^\times x = \frac{dx}{x} = \frac{u dy}{u y} = \frac{dy}{y} = d^\times y$:
$$\int_0^\infty \left| f\left(\frac{x}{u}\right) \right|^2 d^\times x = \int_0^\infty |f(y)|^2 d^\times y = \|f\|_{\mathcal{H}}^2.$$

Sustituyendo esta invariancia por escala en la cota superior:
$$\|K_\Phi f\|_{\mathcal{H}} \le \int_0^\infty |\Phi(u)| \|f\|_{\mathcal{H}} \, d^\times u = \left( \int_0^\infty |\Phi(u)| \, d^\times u \right) \|f\|_{\mathcal{H}}.$$

Dado que $\Phi \in L^1_w(\mathbb{R}_+)$, la integral $\|\Phi\|_{L^1(d^\times u)} = \int_0^\infty |\Phi(u)| \, d^\times u$ es finita. Por ende, $K_\Phi$ es un operador lineal acotado en todo el espacio $\mathcal{H}$, de donde se deduce inmediatamente que $\mathcal{D}(K_\Phi) = \mathcal{H}$ y que $\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{L^1(d^\times u)}$.

---

#### Parte II: Diagonalización de Mellin y Justificación de Fubini-Tonelli
Demostraremos primero la identidad de multiplicador para funciones de prueba en el subespacio denso $C_c^\infty(\mathbb{R}_+) \subset \mathcal{H}$.

Sea $f \in C_c^\infty(\mathbb{R}_+)$. Por definición de la transformada de Mellin $\mathcal{M}_{1/2}$:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \int_0^\infty x^{-\frac{1}{2} - it} (K_\Phi f)(x) \, d^\times x = \int_0^\infty x^{-\frac{1}{2} - it} \left( \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) d^\times u \right) d^\times x.$$

Para intercambiar el orden de integración entre $d^\times x$ y $d^\times u$, consideramos la medida producto de Radon $d^\times x \otimes d^\times u$ sobre el espacio producto $\mathbb{R}_+ \times \mathbb{R}_+$. Debemos verificar la integrabilidad absoluta de la función integrando
$$F(x, u) = x^{-\frac{1}{2} - it} \Phi(u) f\left(\frac{x}{u}\right)$$
respecto a $d^\times x \otimes d^\times u$. Evaluamos la integral del módulo:
$$I := \int_0^\infty \int_0^\infty \left| x^{-\frac{1}{2} - it} \Phi(u) f\left(\frac{x}{u}\right) \right| d^\times u \, d^\times x = \int_0^\infty \int_0^\infty x^{-1/2} |\Phi(u)| \left| f\left(\frac{x}{u}\right) \right| d^\times u \, d^\times x.$$

Realizamos la transformación de variables biyectiva y suave $\Psi: \mathbb{R}_+ \times \mathbb{R}_+ \to \mathbb{R}_+ \times \mathbb{R}_+$ dada por $(x, u) \mapsto (y, u)$, donde $y = x/u$. El jacobiano de la medida satisface $d^\times x \, d^\times u = d^\times y \, d^\times u$. Sustituyendo $x = u y$ y $x^{-1/2} = u^{-1/2} y^{-1/2}$:
$$I = \int_0^\infty \int_0^\infty u^{-1/2} y^{-1/2} |\Phi(u)| |f(y)| \, d^\times u \, d^\times y = \left( \int_0^\infty u^{-1/2} |\Phi(u)| \, d^\times u \right) \left( \int_0^\infty y^{-1/2} |f(y)| \, d^\times y \right).$$

Analicemos los dos factores resultantes:
1. Puesto que $\Phi \in L^1_w(\mathbb{R}_+)$, el término $\int_0^\infty u^{-1/2} |\Phi(u)| \, d^\times u \le \|\Phi\|_{L^1_w} < \infty$.
2. Puesto que $f \in C_c^\infty(\mathbb{R}_+)$, el soporte de $f$ está contenido en un intervalo compacto $[a, b] \subset (0, \infty)$. La función $y \mapsto y^{-1/2} |f(y)|$ es continua y de soporte compacto en $(0, \infty)$, luego es acotada por una constante $C_f > 0$. Por tanto,
   $$\int_0^\infty y^{-1/2} |f(y)| \, d^\times y = \int_a^b y^{-1/2} |f(y)| \, \frac{dy}{y} \le C_f \int_a^b y^{-3/2} \, dy < \infty.$$

Consecuentemente, $I < \infty$, lo que demuestra que $F \in L^1(\mathbb{R}_+ \times \mathbb{R}_+, d^\times x \otimes d^\times u)$. En virtud del Teorema de Fubini-Tonelli, el orden de integración puede intercambiarse rigurosamente:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \int_0^\infty \Phi(u) \left( \int_0^\infty x^{-\frac{1}{2} - it} f\left(\frac{x}{u}\right) d^\times x \right) d^\times u.$$

En la integral interior respecto a $x$, efectuamos la sustitución $y = x/u \implies x = u y$, lo cual implica $x^{-\frac{1}{2} - it} = u^{-\frac{1}{2} - it} y^{-\frac{1}{2} - it}$ y $d^\times x = d^\times y$:
$$\int_0^\infty x^{-\frac{1}{2} - it} f\left(\frac{x}{u}\right) d^\times x = \int_0^\infty u^{-\frac{1}{2} - it} y^{-\frac{1}{2} - it} f(y) \, d^\times y = u^{-\frac{1}{2} - it} (\mathcal{M}_{1/2} f)(t).$$

Sustituyendo este resultado en la expresión integral exterior:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \int_0^\infty \Phi(u) u^{-\frac{1}{2} - it} (\mathcal{M}_{1/2} f)(t) \, d^\times u = \left( \int_0^\infty u^{-\frac{1}{2} - it} \Phi(u) \, d^\times u \right) (\mathcal{M}_{1/2} f)(t) = m_\Phi(t) \cdot (\mathcal{M}_{1/2} f)(t).$$

Dado que $C_c^\infty(\mathbb{R}_+)$ es un subespacio denso de $\mathcal{H}$ y los operadores $\mathcal{M}_{1/2} K_\Phi \mathcal{M}_{1/2}^{-1}$ y $M_{m_\Phi}$ son operadores lineales acotados sobre $L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$, la relación
$$\mathcal{M}_{1/2} (K_\Phi f) = M_{m_\Phi} (\mathcal{M}_{1/2} f)$$
se extiende por continuidad de manera única a todo $f \in \mathcal{H}$.

Nota de acotación del multiplicador: La función $m_\Phi(t) = \int_0^\infty u^{-1/2 - it} \Phi(u) d^\times u$ es acotada uniformemente sobre $\mathbb{R}$, pues $|m_\Phi(t)| \le \int_0^\infty u^{-1/2} |\Phi(u)| d^\times u \le \|\Phi\|_{L^1_w} < \infty$. Por el Teorema de Convergencia Dominada, $m_\Phi(t)$ es continua, de donde $m_\Phi \in C_b(\mathbb{R})$.

---

#### Parte III: Autoadjunticidad y Simetría Involutionaria del Núcleo
Dado que $\mathcal{M}_{1/2}: \mathcal{H} \to L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$ es una isometría unitaria, el operador $K_\Phi$ es autoadjunto si y solo si el operador de multiplicación equivalente $M_{m_\Phi}$ es autoadjunto en $L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$.

Un operador de multiplicación por una función continua acotada $m_\Phi$ es autoadjunto si y solo si su multiplicador es una función de valor real casi en todas partes sobre $\mathbb{R}$:
$$K_\Phi = K_\Phi^* \iff m_\Phi(t) = \overline{m_\Phi(t)}, \quad \forall t \in \mathbb{R}.$$

Calculamos el complejo conjugado del multiplicador $m_\Phi(t)$:
$$\overline{m_\Phi(t)} = \overline{\int_0^\infty u^{-\frac{1}{2} - it} \Phi(u) \, d^\times u} = \int_0^\infty u^{-\frac{1}{2} + it} \overline{\Phi(u)} \, d^\times u.$$

Efectuamos el cambio de variable $v = u^{-1}$, observando que $d^\times u = \frac{du}{u} = \frac{v^{-2} dv}{v^{-1}} = \frac{dv}{v} = d^\times v$:
$$\overline{m_\Phi(t)} = \int_0^\infty v^{\frac{1}{2} - it} \overline{\Phi(v^{-1})} \, d^\times v = \int_0^\infty v^{-\frac{1}{2} - it} \left( v \cdot \overline{\Phi(v^{-1})} \right) d^\times v = \mathcal{M}_{1/2}\left( v \mapsto v \overline{\Phi(v^{-1})} \right)(t).$$

Por la inyectividad y el carácter isométrico de la transformada de Mellin $\mathcal{M}_{1/2}$, $m_\Phi(t) = \overline{m_\Phi(t)}$ para todo $t \in \mathbb{R}$ si y solo si las transformadas de Mellin de las funciones $\Phi(x)$ y $x \overline{\Phi(x^{-1})}$ coinciden casi en todas partes en $\mathbb{R}_+$:
$$\Phi(x) = x \cdot \overline{\Phi(x^{-1})} \quad \text{casi en todas partes en } \mathbb{R}_+.$$

Sustituyendo $x$ por $x^{-1}$, esta condición es idénticamente equivalente a la relación de simetría involutiva
$$\Phi(x^{-1}) = x \cdot \overline{\Phi(x)} \quad \text{casi en todas partes en } \mathbb{R}_+.$$
Esto completa la demostración rigurosa del Teorema 5.1. ◼

---

## 5.3 Conclusiones y Caracterización Espectral del Capítulo 5

El Teorema 5.1 establece formalmente que el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}_+, d^\times x)$ admite una diagonalización espectral completa para el álgebra de operadores de convolución multiplicativa $K_\Phi$ mediante la transformada isométrica de Mellin $\mathcal{M}_{1/2}$.

### Corolario 5.2 (Espectro del Operador de Convolución)
Para cualquier núcleo autoadjunto $\Phi \in L^1_w(\mathbb{R}_+)$ que satisfaga la simetría $\Phi(x^{-1}) = x \overline{\Phi(x)}$, el espectro del operador autoadjunto $K_\Phi$ es puramente continuo y viene dado por la clausura de la imagen del multiplicador de Mellin:
$$\sigma(K_\Phi) = \overline{m_\Phi(\mathbb{R})} \subset \mathbb{R}.$$
En particular, el espectro puntual de $K_\Phi$ en el espacio no ponderado $\mathcal{H}$ es vacío ($\sigma_p(K_\Phi) = \emptyset$), garantizando la naturaleza puramente continua del espectro en la representación no truncada. ◼