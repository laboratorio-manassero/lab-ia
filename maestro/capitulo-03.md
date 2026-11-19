# Capítulo 3: Teorema de Diagonalización Espectral de Mellin y Operadores de Convolución Multiplicativa

## 3.1 Operadores de Convolución Multiplicativa en el Espacio de Hilbert $\mathcal{H}_{1/2}$

Sea $(\mathbb{R}_+, \mathcal{B}, d^\times x)$ el grupo abeliano localmente compacto de los números reales estrictamente positivos dotado de la medida de Haar multiplicativa $d^\times x = \frac{dx}{x}$, la cual es invariante bajo el grupo de traslaciones multiplicativas $x \mapsto ax$ para todo $a > 0$. Denotamos por $\mathcal{H}_{1/2} := L^2(\mathbb{R}_+, d^\times x)$ el espacio de Hilbert de las clases de equivalencia de funciones medibles $f: \mathbb{R}_+ \to \mathbb{C}$ integrables al cuadrado respecto a la medida de Haar $d^\times x$, equipado con el producto escalar canónico
$$\langle f, g \rangle_{\mathcal{H}_{1/2}} = \int_0^\infty f(x) \overline{g(x)} \, d^\times x = \int_0^\infty f(x) \overline{g(x)} \, \frac{dx}{x}$$
y la norma inducida $\|f\|_{\mathcal{H}_{1/2}} = \left( \int_0^\infty |f(x)|^2 \, d^\times x \right)^{1/2}$.

---

### Definición 3.1 (Núcleo de Convolución Admisible)
Sea $\Phi: \mathbb{R}_+ \to \mathbb{C}$ una función medible en el sentido de Lebesgue. Decimos que $\Phi$ es un *núcleo de convolución admisible de orden $1/2$* si satisface la condición de integrabilidad ponderada
$$C_\Phi := \int_0^\infty |\Phi(y)| \, y^{-1/2} \, dy = \int_0^\infty |\Phi(y)| \, y^{1/2} \, d^\times y < \infty.$$

---

### Definición 3.2 (Operador de Convolución Multiplicativa)
Para cada núcleo admisible $\Phi$, se define el *operador de convolución multiplicativa* $K_\Phi$ sobre el dominio denso $\mathcal{D}(K_\Phi) = C_c^\infty(\mathbb{R}_+) \subset \mathcal{H}_{1/2}$ mediante la integral de Haar
$$(K_\Phi f)(x) = (\Phi \star_{\text{mult}} f)(x) := \int_0^\infty \Phi\left(\frac{x}{y}\right) f(y) \, d^\times y, \quad x \in \mathbb{R}_+.$$

---

## 3.2 El Teorema Fundamental de Diagonalización de Mellin

---

### Teorema 3.1 (Teorema de Diagonalización Espectral de Mellin-Weil)
Sea $\Phi: \mathbb{R}_+ \to \mathbb{C}$ un núcleo de convolución admisible de orden $1/2$ que satisface $C_\Phi < \infty$. Entonces:

1. El operador $K_\Phi$, definido inicialmente sobre $\mathcal{D}(K_\Phi) = C_c^\infty(\mathbb{R}_+)$, admite una única extensión lineal acotada a todo el espacio de Hilbert $\mathcal{H}_{1/2}$, la cual denotamos por $K_\Phi \in \mathcal{B}(\mathcal{H}_{1/2})$, y su norma de operador satisface la cota superior
   $$\|K_\Phi\|_{\mathcal{B}(\mathcal{H}_{1/2})} \le C_\Phi = \int_0^\infty |\Phi(y)| \, y^{-1/2} \, dy.$$

2. La transformada de Mellin sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$, definida para $f \in C_c^\infty(\mathbb{R}_+)$ por
   $$\mathcal{M}_{1/2}(f)(t) := \int_0^\infty f(x) \, x^{it - 1/2} \, dx = \int_0^\infty f(x) \, x^{it + 1/2} \, d^\times x, \quad t \in \mathbb{R},$$
   se extiende de manera única a una isometría unitaria $\mathcal{M}_{1/2}: \mathcal{H}_{1/2} \to L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$ que diagonaliza exactamente el operador $K_\Phi$. Específicamente, para todo $f \in \mathcal{H}_{1/2}$, se verifica la identidad operacional en $L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$:
   $$\mathcal{M}_{1/2}(K_\Phi f)(t) = m_\Phi(t) \cdot (\mathcal{M}_{1/2} f)(t) \quad \text{para casi todo } t \in \mathbb{R},$$
   donde la función multiplicadora $m_\Phi: \mathbb{R} \to \mathbb{C}$ es continua, acotada por $\|m_\Phi\|_\infty \le C_\Phi$, y viene dada explícitamente por la integral analítica
   $$m_\Phi(t) = \int_0^\infty \Phi(y) \, y^{it - 1/2} \, dy = \int_0^\infty \Phi(y) \, y^{it + 1/2} \, d^\times y.$$

---

#### Demostración

La demostración se desarrolla rigurosamente en cuatro partes continuas y analíticamente completas.

##### Parte I: Acotación y Dominio del Operador $K_\Phi$
Sea $f \in C_c^\infty(\mathbb{R}_+)$. Mediante la sustitución de variable $u = x/y$ en la integral de convolución, observando que $y = x/u$ y que la medida de Haar es invariante ($d^\times y = d^\times u$), el operador adopta la forma equivalente
$$(K_\Phi f)(x) = \int_0^\infty \Phi(u) \, f\left(\frac{x}{u}\right) \, d^\times u.$$

Asumiendo provisionalmente la convergencia y el intercambio de integrales (demostrados formalmente en la Parte II), evaluamos la transformada de Mellin $\mathcal{M}_{1/2}$ sobre $(K_\Phi f)$:
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \int_0^\infty \left( \int_0^\infty \Phi(u) f\left(\frac{x}{u}\right) d^\times u \right) x^{it - 1/2} \, dx.$$

Efectuando el cambio de variable $z = x/u$ ($x = u z$, $dx = u \, dz$), obtenemos:
$$\int_0^\infty f\left(\frac{x}{u}\right) x^{it - 1/2} \, dx = \int_0^\infty f(z) \, (u z)^{it - 1/2} \, u \, dz = u^{it + 1/2} \int_0^\infty f(z) \, z^{it - 1/2} \, dz = u^{it + 1/2} (\mathcal{M}_{1/2} f)(t).$$
Por lo tanto,
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = \left( \int_0^\infty \Phi(u) \, u^{it + 1/2} \, d^\times u \right) (\mathcal{M}_{1/2} f)(t) = m_\Phi(t) \cdot (\mathcal{M}_{1/2} f)(t),$$
donde $m_\Phi(t) = \int_0^\infty \Phi(u) u^{it - 1/2} du$. El módulo del multiplicador satisface la estimación uniforme
$$|m_\Phi(t)| \le \int_0^\infty |\Phi(u)| \left| u^{it - 1/2} \right| du = \int_0^\infty |\Phi(u)| \, u^{-1/2} \, du = C_\Phi < \infty \quad \forall t \in \mathbb{R}.$$

Puesto que $\mathcal{M}_{1/2}: \mathcal{H}_{1/2} \to L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$ es una isometría unitaria por el Teorema de Plancherel-Mellin, preserva la norma de Hilbert:
$$\|K_\Phi f\|_{\mathcal{H}_{1/2}} = \|\mathcal{M}_{1/2}(K_\Phi f)\|_{L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)} = \|m_\Phi \cdot \mathcal{M}_{1/2} f\|_{L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)} \le \|m_\Phi\|_\infty \|\mathcal{M}_{1/2} f\|_{L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)} \le C_\Phi \|f\|_{\mathcal{H}_{1/2}}.$$

Dado que $\mathcal{D}(K_\Phi) = C_c^\infty(\mathbb{R}_+)$ es un denso denso en $\mathcal{H}_{1/2}$, el Teorema de Extensión por Continuidad para operadores lineales acotados garantiza que $K_\Phi$ se extiende de forma única a un operador lineal acotado $K_\Phi \in \mathcal{B}(\mathcal{H}_{1/2})$ con $\|K_\Phi\|_{\mathcal{B}(\mathcal{H}_{1/2})} \le C_\Phi$. Esto concluye la Parte I.

---

##### Parte II: Integrabilidad Absoluta y Aplicación del Teorema de Fubini-Tonelli
Sea $f \in C_c^\infty(\mathbb{R}_+)$ y $t \in \mathbb{R}$ fijo. Para justificar el intercambio de integrales del cálculo operacional, consideramos la función de dos variables $F: \mathbb{R}_+ \times \mathbb{R}_+ \to \mathbb{C}$ definida por
$$F(x, u) = \Phi(u) \, f\left(\frac{x}{u}\right) x^{it - 1/2} \, u^{-1}.$$

Demostraremos que $F$ es absolutamente integrable respecto a la medida de producto de Lebesgue $dx \otimes du$ sobre $\mathbb{R}_+ \times \mathbb{R}_+$. Consideramos la integral del módulo $|F(x, u)|$:
$$I := \int_0^\infty \int_0^\infty |F(x, u)| \, dx \, du = \int_0^\infty |\Phi(u)| \left( \int_0^\infty \left| f\left(\frac{x}{u}\right) \right| x^{-1/2} \, dx \right) \frac{du}{u}.$$

En la integral interna con respecto a $x$, realizamos la sustitución lineal $z = x/u$, de modo que $x = u z$ y $dx = u \, dz$. Por consiguiente, $x^{-1/2} dx = (u z)^{-1/2} u \, dz = u^{1/2} z^{-1/2} dz$. Obtenemos:
$$\int_0^\infty \left| f\left(\frac{x}{u}\right) \right| x^{-1/2} \, dx = \int_0^\infty |f(z)| \, u^{1/2} z^{-1/2} \, dz = u^{1/2} \int_0^\infty |f(z)| \, z^{-1/2} \, dz.$$

Dado que $f \in C_c^\infty(\mathbb{R}_+)$, existe un compacto $K \subset (0, \infty)$ tal que $\operatorname{supp}(f) \subset K$. La función $z \mapsto |f(z)| z^{-1/2}$ es continua y tiene soporte compacto en $(0, \infty)$, de modo que su integral es estrictamente finita:
$$M_f := \int_0^\infty |f(z)| \, z^{-1/2} \, dz = \int_K |f(z)| \, z^{-1/2} \, dz < \infty.$$

Sustituyendo este valor en la expresión de la integral doble $I$:
$$I = \int_0^\infty |\Phi(u)| \cdot u^{1/2} M_f \, \frac{du}{u} = M_f \int_0^\infty |\Phi(u)| \, u^{-1/2} \, du = M_f \cdot C_\Phi.$$

Por la hipótesis de admisibilidad de la Definición 3.1, $C_\Phi < \infty$, de donde se sigue que $I = M_f \cdot C_\Phi < \infty$. En consecuencia, $F \in L^1(\mathbb{R}_+ \times \mathbb{R}_+, dx \otimes du)$. Por el Teorema de Fubini-Tonelli, las integrales iteradas existen, son finitas y coinciden en cualquier orden de integración. Esto concluye la Parte II.

---

##### Parte III: Cálculo Explícito del Multiplicador Espectral
En virtud de la integrabilidad absoluta demostrada en la Parte II, aplicamos el Teorema de Fubini para intercambiar el orden de integración en la transformada de Mellin de $(K_\Phi f)$:
$$\begin{aligned}
\mathcal{M}_{1/2}(K_\Phi f)(t) &= \int_0^\infty (K_\Phi f)(x) \, x^{it - 1/2} \, dx \\
&= \int_0^\infty \left( \int_0^\infty \Phi(u) \, f\left(\frac{x}{u}\right) \, \frac{du}{u} \right) x^{it - 1/2} \, dx \\
&= \int_0^\infty \Phi(u) \left( \int_0^\infty f\left(\frac{x}{u}\right) x^{it - 1/2} \, dx \right) \frac{du}{u}.
\end{aligned}$$

Sustituyendo el resultado del cambio de variable de la Parte I, $\int_0^\infty f(x/u) x^{it - 1/2} dx = u^{it + 1/2} (\mathcal{M}_{1/2} f)(t)$, la expresión se transforma en:
$$\begin{aligned}
\mathcal{M}_{1/2}(K_\Phi f)(t) &= \int_0^\infty \Phi(u) \, \left[ u^{it + 1/2} (\mathcal{M}_{1/2} f)(t) \right] \frac{du}{u} \\
&= \left( \int_0^\infty \Phi(u) \, u^{it - 1/2} \, du \right) (\mathcal{M}_{1/2} f)(t) \\
&= m_\Phi(t) \cdot (\mathcal{M}_{1/2} f)(t).
\end{aligned}$$

Asimismo, para comprobar la continuidad de $m_\Phi: \mathbb{R} \to \mathbb{C}$, tomemos una sucesión $t_n \to t$ en $\mathbb{R}$. La sucesión de integrandos $g_n(u) = \Phi(u) u^{it_n - 1/2}$ satisface $g_n(u) \to \Phi(u) u^{it - 1/2}$ puntualmente para todo $u > 0$, y está dominada por $|g_n(u)| \le |\Phi(u)| u^{-1/2} \in L^1(\mathbb{R}_+, du)$. Por el Teorema de Convergencia Dominada de Lebesgue, $\lim_{n \to \infty} m_\Phi(t_n) = m_\Phi(t)$, garantizando la continuidad uniforme de $m_\Phi$ en $\mathbb{R}$. Esto concluye la Parte III.

---

##### Parte IV: Extensión por Densidad a $\mathcal{H}_{1/2}$ e Invariancia Espectral
Sea $f \in \mathcal{H}_{1/2}$ una función arbitraria. Por la densidad de $C_c^\infty(\mathbb{R}_+)$ en $\mathcal{H}_{1/2}$, existe una sucesión de funciones $(f_n)_{n=1}^\infty \subset C_c^\infty(\mathbb{R}_+)$ tal que
$$\lim_{n \to \infty} \|f_n - f\|_{\mathcal{H}_{1/2}} = 0.$$

Por la acotación de $K_\Phi$ en $\mathcal{H}_{1/2}$ (Parte I):
$$\|K_\Phi f_n - K_\Phi f\|_{\mathcal{H}_{1/2}} \le \|K_\Phi\|_{\mathcal{B}(\mathcal{H}_{1/2})} \|f_n - f\|_{\mathcal{H}_{1/2}} \le C_\Phi \|f_n - f\|_{\mathcal{H}_{1/2}} \xrightarrow[n \to \infty]{} 0.$$

Dado que $\mathcal{M}_{1/2}: \mathcal{H}_{1/2} \to L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$ es una isometría unitaria continua, preserva los límites fuertes:
$$\lim_{n \to \infty} \|\mathcal{M}_{1/2}(K_\Phi f_n) - \mathcal{M}_{1/2}(K_\Phi f)\|_{L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)} = 0.$$

Por otra parte, por la Parte III, para cada $n \in \mathbb{N}$ se cumple la identidad $\mathcal{M}_{1/2}(K_\Phi f_n) = m_\Phi \cdot \mathcal{M}_{1/2}(f_n)$. Analizamos el límite de este producto en $L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$:
$$\begin{aligned}
\|m_\Phi \cdot \mathcal{M}_{1/2}(f_n) - m_\Phi \cdot \mathcal{M}_{1/2}(f)\|_{L^2} &\le \|m_\Phi\|_\infty \|\mathcal{M}_{1/2}(f_n) - \mathcal{M}_{1/2}(f)\|_{L^2} \\
&\le C_\Phi \|f_n - f\|_{\mathcal{H}_{1/2}} \xrightarrow[n \to \infty]{} 0.
\end{aligned}$$

Por la unicidad del límite en $L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$, deducimos que
$$\mathcal{M}_{1/2}(K_\Phi f)(t) = m_\Phi(t) \cdot (\mathcal{M}_{1/2} f)(t) \quad \text{para casi todo } t \in \mathbb{R}.$$
La demostración del Teorema 3.1 queda plenamente completada. $\blacksquare$

---

## 3.3 Propiedades Espectrales y Álgebra de Operadores de Convolución

---

### Proposición 3.2 (Estructura Algebraica y Espectral de los Operadores $K_\Phi$)
Sea $\mathcal{A}_{\text{mult}}$ la familia de operadores de convolución multiplicativa asociados a núcleos admisibles de orden $1/2$. Se verifican las siguientes propiedades:

1. **Estructura de Álgebra Conmutativa:** Para cualesquiera núcleos admisibles $\Phi_1, \Phi_2$, el producto de operadores conmuta y satisface
   $$K_{\Phi_1} K_{\Phi_2} = K_{\Phi_2} K_{\Phi_1} = K_{\Phi_1 \star_{\text{mult}} \Phi_2},$$
   donde $(\Phi_1 \star_{\text{mult}} \Phi_2)(x) = \int_0^\infty \Phi_1\left(\frac{x}{y}\right) \Phi_2(y) \, d^\times y$.

2. **Adjunto de Hilbert:** El operador adjunto $K_\Phi^*$ de $K_\Phi$ en $\mathcal{H}_{1/2}$ es de nuevo un operador de convolución multiplicativa asociado al núcleo reflejado y conjugado $\Phi^*(y) := y^{-1} \overline{\Phi(y^{-1})}$, es decir,
   $$K_\Phi^* = K_{\Phi^*}.$$

3. **Normalidad y Criterio de Autoadjunticidad:** Todo operador $K_\Phi \in \mathcal{A}_{\text{mult}}$ es normal ($K_\Phi K_\Phi^* = K_\Phi^* K_\Phi$). Además, $K_\Phi$ es autoadjunto ($K_\Phi^* = K_\Phi$) si y solo si el núcleo satisface la simetría funcional $\Phi(y) = y^{-1} \overline{\Phi(y^{-1})}$ para casi todo $y > 0$, lo cual equivale a que el multiplicador de Mellin $m_\Phi(t)$ sea una función real para todo $t \in \mathbb{R}$.

4. **Caracterización del Espectro:** El espectro de $K_\Phi$ como operador lineal acotado en $\mathcal{H}_{1/2}$ viene dado por la clausura del rango de su multiplicador espectral:
   $$\sigma(K_\Phi) = \overline{m_\Phi(\mathbb{R})} = \overline{\{m_\Phi(t) : t \in \mathbb{R}\}} \subset \mathbb{C}.$$

---

#### Demostración

##### 1. Estructura de Álgebra Conmutativa
Por el Teorema 3.1, para todo $f \in \mathcal{H}_{1/2}$ se tiene:
$$\mathcal{M}_{1/2}((K_{\Phi_1} K_{\Phi_2}) f)(t) = m_{\Phi_1}(t) \cdot \mathcal{M}_{1/2}(K_{\Phi_2} f)(t) = m_{\Phi_1}(t) m_{\Phi_2}(t) (\mathcal{M}_{1/2} f)(t).$$
Como el producto de funciones escalares en $\mathbb{C}$ es conmutativo, $m_{\Phi_1}(t) m_{\Phi_2}(t) = m_{\Phi_2}(t) m_{\Phi_1}(t) = m_{\Phi_1 \star_{\text{mult}} \Phi_2}(t)$, de lo cual se deduce por la inyectividad de $\mathcal{M}_{1/2}$ que $K_{\Phi_1} K_{\Phi_2} = K_{\Phi_2} K_{\Phi_1} = K_{\Phi_1 \star_{\text{mult}} \Phi_2}$.

##### 2. Operador Adjunto
Sean $f, g \in C_c^\infty(\mathbb{R}_+)$. Usando la propiedad unitaria de $\mathcal{M}_{1/2}$:
$$\langle K_\Phi f, g \rangle_{\mathcal{H}_{1/2}} = \langle \mathcal{M}_{1/2}(K_\Phi f), \mathcal{M}_{1/2} g \rangle_{L^2} = \int_{-\infty}^\infty m_\Phi(t) (\mathcal{M}_{1/2} f)(t) \overline{(\mathcal{M}_{1/2} g)(t)} \, \frac{dt}{2\pi} = \int_{-\infty}^\infty (\mathcal{M}_{1/2} f)(t) \overline{\overline{m_\Phi(t)} (\mathcal{M}_{1/2} g)(t)} \, \frac{dt}{2\pi}.$$

Calculamos la conjugada del multiplicador $m_\Phi(t)$:
$$\overline{m_\Phi(t)} = \overline{\int_0^\infty \Phi(y) \, y^{it - 1/2} \, dy} = \int_0^\infty \overline{\Phi(y)} \, y^{-it - 1/2} \, dy.$$
Efectuando la sustitución $u = y^{-1}$ ($y = u^{-1}$, $dy = u^{-2} du$):
$$\overline{m_\Phi(t)} = \int_0^\infty \overline{\Phi(u^{-1})} \, u^{it + 1/2} \, u^{-2} \, du = \int_0^\infty \left[ u^{-1} \overline{\Phi(u^{-1})} \right] u^{it - 1/2} \, du = \int_0^\infty \Phi^*(u) \, u^{it - 1/2} \, du = m_{\Phi^*}(t).$$
Así, $\overline{m_\Phi(t)} (\mathcal{M}_{1/2} g)(t) = \mathcal{M}_{1/2}(K_{\Phi^*} g)(t)$, por lo que $\langle K_\Phi f, g \rangle_{\mathcal{H}_{1/2}} = \langle f, K_{\Phi^*} g \rangle_{\mathcal{H}_{1/2}}$. Por la densidad de $C_c^\infty(\mathbb{R}_+)$, $K_\Phi^* = K_{\Phi^*}$.

##### 3. Normalidad y Autoadjunticidad
Como $m_{\Phi^*}(t) = \overline{m_\Phi(t)}$, el multiplicador del operador $K_\Phi K_\Phi^*$ es $m_\Phi(t) \overline{m_\Phi(t)} = |m_\Phi(t)|^2 = \overline{m_\Phi(t)} m_\Phi(t)$, el cual coincide con el multiplicador de $K_\Phi^* K_\Phi$. Por ende, $K_\Phi K_\Phi^* = K_\Phi^* K_\Phi$, demostrando que $K_\Phi$ es normal. La igualdad $K_\Phi^* = K_\Phi$ equivale a $m_{\Phi^*}(t) = m_\Phi(t)$ p.p., es decir, $\overline{m_\Phi(t)} = m_\Phi(t)$ p.p., lo cual ocurre si y solo si $m_\Phi(t) \in \mathbb{R}$ para todo $t \in \mathbb{R}$, o en términos del núcleo, $\Phi^*(y) = \Phi(y)$ p.p.

##### 4. Caracterización del Espectro
Dado que $\mathcal{M}_{1/2}$ es una isometría unitaria que transforma $K_\Phi$ en el operador de multiplicación por $m_\Phi$ en $L^2\left(\mathbb{R}, \frac{dt}{2\pi}\right)$, los espectros coinciden: $\sigma(K_\Phi) = \sigma(M_{m_\Phi})$. Para un operador de multiplicación por una función continua $m_\Phi \in C(\mathbb{R})$, su espectro de operadores viene dado exactamente por la clausura de su imagen: $\sigma(M_{m_\Phi}) = \overline{m_\Phi(\mathbb{R})}$. Esto completa la demostración de la Proposición 3.2. ◼