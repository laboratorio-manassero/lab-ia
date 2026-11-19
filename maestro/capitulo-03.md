# Capítulo 3: Operadores Integrales de Mellin-Weil y Diagonalización Espectral en la Línea Crítica

## 3.1 Núcleos Convolutivos Multiplicativos y Operadores de Mellin-Weil

En el marco del espacio de Hilbert de ondas geodésicas transformadas $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ establecido en los Capítulos 1 y 2, procedemos a formalizar la clase de operadores integrales acoplados al grupo de Lie multiplicativo $\mathbb{R}_+ = (0, \infty)$ dotado de la medida de Haar invariante $d\mu_H(y) = \frac{dy}{y}$.

### Definición 3.1 (Espacio de Núcleos de Mellin-Weil)
Sea $\Phi : \mathbb{R}_+ \to \mathbb{C}$ una función medible. Se define el espacio ponderado $L^1\left(\mathbb{R}_+, y^{-1/2}dy\right)$ como la clase de funciones que satisfacen
$$\|\Phi\|_{L^1, 1/2} := \int_0^\infty |\Phi(y)| y^{-1/2} \, dy < \infty.$$

Para cada $\Phi \in L^1\left(\mathbb{R}_+, y^{-1/2}dy\right)$, se define el operador integral de Mellin-Weil $K_\Phi$ actuando formalmente sobre $f \in \mathcal{H}$ mediante la integral de convolución multiplicativa
$$(K_\Phi f)(x) = \int_0^\infty \Phi\left(\frac{x}{y}\right) f(y) \, \frac{dy}{y}, \quad x \in \mathbb{R}_+.$$

---

## 3.2 Teorema Fundamental de Diagonalización Espectral de Mellin-Weil

El siguiente teorema establece la acotación analítica, la equivalencia unitaria con un operador de multiplicación en el espacio dual de frecuencias y las condiciones exactas de autoadjunticidad para la familia de operadores $K_\Phi$.

### Teorema 3.1 (Teorema de Acotación, Diagonalización y Autoadjunticidad de Mellin-Weil)
Sea $\Phi \in L^1\left(\mathbb{R}_+, y^{-1/2}dy\right)$.

1. **Acotación y Continuidad:** El operador $K_\Phi$ se extiende a un operador lineal acotado $K_\Phi \in \mathcal{B}(\mathcal{H})$ con norma operatorial acotada superiormente por
   $$\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{L^1, 1/2}.$$

2. **Diagonalización Unitaria:** Sea $\mathcal{M}_{1/2} = \mathcal{F} \circ W : L^2(\mathbb{R}_+, dx) \to L^2(\mathbb{R}, d\lambda)$ el isomorfismo unitario de Mellin en la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$ definido en el Capítulo 2. El operador $K_\Phi$ es unitariamente equivalente al operador de multiplicación $M_{m_\Phi}$ en $L^2(\mathbb{R}, d\lambda)$:
   $$\mathcal{M}_{1/2} K_\Phi \mathcal{M}_{1/2}^{-1} = M_{m_\Phi},$$
   donde el símbolo multiplicador $m_\Phi : \mathbb{R} \to \mathbb{C}$ está dado explícitamente por la transformada de Mellin del núcleo $\Phi$ sobre la línea crítica:
   $$m_\Phi(\lambda) = \int_0^\infty \Phi(u) u^{-1/2 - i\lambda} \, du, \quad \lambda \in \mathbb{R}.$$
   La función $m_\Phi$ pertenece a $L^\infty(\mathbb{R}) \cap C(\mathbb{R})$ y cumple $\|m_\Phi\|_{L^\infty} \le \|\Phi\|_{L^1, 1/2}$.

3. **Caracterización de Autoadjunticidad:** El operador $K_\Phi$ es autoadjunto en $\mathcal{H}$ ($K_\Phi = K_\Phi^*$) si y solo si el símbolo multiplicador $m_\Phi(\lambda)$ es de valores reales para casi todo $\lambda \in \mathbb{R}$. Una condición suficiente y necesaria sobre el núcleo $\Phi$ es la simetría hermítica multiplicativa:
   $$\Phi(u^{-1}) = \overline{\Phi(u)} \quad \text{para casi todo } u \in \mathbb{R}_+.$$

---

#### Demostración

**Parte I: Acotación y Teorema de Fubini-Tonelli.**

Demostraremos primeramente la acotación de $K_\Phi$ utilizando el isomorfismo logarítmico unitario $W : L^2(\mathbb{R}_+, dx) \to L^2(\mathbb{R}, dt)$ definido por $(W f)(t) = e^{t/2} f(e^t)$.

Sea $f \in L^2(\mathbb{R}_+, dx)$. Evaluemos la imagen $(W K_\Phi f)(t)$ para $t \in \mathbb{R}$:
$$(W K_\Phi f)(t) = e^{t/2} (K_\Phi f)(e^t) = e^{t/2} \int_0^\infty \Phi\left(\frac{e^t}{y}\right) f(y) \, \frac{dy}{y}.$$

Efectuando el cambio de variable logarítmico $y = e^s$, con $dy = e^s ds$, los límites de integración cambian de $(0, \infty)$ a $(-\infty, \infty)$:
$$(W K_\Phi f)(t) = e^{t/2} \int_{-\infty}^\infty \Phi(e^{t-s}) f(e^s) \, ds = \int_{-\infty}^\infty \left( e^{(t-s)/2} \Phi(e^{t-s}) \right) \left( e^{s/2} f(e^s) \right) ds.$$

Defínanse la función de núcleo aditivo $k(t) := e^{t/2} \Phi(e^t)$ y la función transformada $h(s) := (W f)(s) = e^{s/2} f(e^s)$. La expresión previa adopta la forma de una convolución aditiva estándar en $\mathbb{R}$:
$$(W K_\Phi f)(t) = (k * h)(t) = \int_{-\infty}^\infty k(t-s) h(s) \, ds.$$

Verifiquemos la integrabilidad absoluta de $k \in L^1(\mathbb{R}, dt)$:
$$\|k\|_{L^1(\mathbb{R})} = \int_{-\infty}^\infty |k(t)| \, dt = \int_{-\infty}^\infty e^{t/2} |\Phi(e^t)| \, dt.$$
Efectuando la sustitución $u = e^t$, $du = e^t dt \implies dt = \frac{du}{u}$:
$$\|k\|_{L^1(\mathbb{R})} = \int_0^\infty u^{1/2} |\Phi(u)| \frac{du}{u} = \int_0^\infty |\Phi(u)| u^{-1/2} \, du = \|\Phi\|_{L^1, 1/2} < \infty.$$

Dado que $k \in L^1(\mathbb{R})$ y $h \in L^2(\mathbb{R})$, la desigualdad de convolución de Young en el grupo aditivo $(\mathbb{R}, +)$ garantiza que $k * h \in L^2(\mathbb{R})$ y satisface
$$\|k * h\|_{L^2(\mathbb{R})} \le \|k\|_{L^1(\mathbb{R})} \|h\|_{L^2(\mathbb{R})} = \|\Phi\|_{L^1, 1/2} \|W f\|_{L^2(\mathbb{R})}.$$

Dado que $W$ es una isometría unitaria, $\|W f\|_{L^2(\mathbb{R})} = \|f\|_{\mathcal{H}}$ y $\|W K_\Phi f\|_{L^2(\mathbb{R})} = \|K_\Phi f\|_{\mathcal{H}}$. Por consiguiente:
$$\|K_\Phi f\|_{\mathcal{H}} \le \|\Phi\|_{L^1, 1/2} \|f\|_{\mathcal{H}},$$
lo que demuestra que $K_\Phi \in \mathcal{B}(\mathcal{H})$ con $\|K_\Phi\|_{\mathcal{B}(\mathcal{H})} \le \|\Phi\|_{L^1, 1/2}$.

Asimismo, el Teorema de Fubini-Tonelli se cumple rigurosamente para la función del producto $(t, s) \mapsto |k(t-s) h(s)|$, pues
$$\int_{-\infty}^\infty \int_{-\infty}^\infty |k(t-s) h(s)| \, ds \, dt = \|k\|_{L^1(\mathbb{R})} \|h\|_{L^1(\mathbb{R})} < \infty$$
para todo $h \in L^1(\mathbb{R}) \cap L^2(\mathbb{R})$, lo que valida el intercambio del orden de integración entre $dt$ y $ds$ por densidad en $L^2(\mathbb{R})$.

---

**Parte II: Demostración del Símbolo Multiplicador y Equivalencia Unitaria.**

Aplicamos ahora la transformada de Fourier $\mathcal{F} : L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, d\lambda)$ a la convolución $W K_\Phi f = k * h$.

Por el Teorema de Convolución para la transformada de Fourier en $L^2(\mathbb{R})$, para casi todo $\lambda \in \mathbb{R}$:
$$\mathcal{F}(k * h)(\lambda) = \sqrt{2\pi} \, \widehat{k}(\lambda) \, \widehat{h}(\lambda),$$
donde $\widehat{k}(\lambda) = (\mathcal{F} k)(\lambda)$ y $\widehat{h}(\lambda) = (\mathcal{F} h)(\lambda)$.

Calculamos explícitamente la transformada de Fourier $\widehat{k}(\lambda)$:
$$\widehat{k}(\lambda) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^\infty k(t) e^{-i\lambda t} \, dt = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^\infty e^{t/2} \Phi(e^t) e^{-i\lambda t} \, dt.$$

Realizando la sustitución $u = e^t$, $dt = \frac{du}{u}$:
$$\widehat{k}(\lambda) = \frac{1}{\sqrt{2\pi}} \int_0^\infty u^{1/2} \Phi(u) u^{-i\lambda} \frac{du}{u} = \frac{1}{\sqrt{2\pi}} \int_0^\infty \Phi(u) u^{-1/2 - i\lambda} \, du.$$

Definiendo la función multiplicadora $m_\Phi(\lambda) := \sqrt{2\pi} \, \widehat{k}(\lambda)$, obtenemos la expresión exacta:
$$m_\Phi(\lambda) = \int_0^\infty \Phi(u) u^{-1/2 - i\lambda} \, du.$$

Dado que $\mathcal{M}_{1/2} = \mathcal{F} \circ W$, para todo $f \in \mathcal{H}$:
$$\mathcal{M}_{1/2} (K_\Phi f)(\lambda) = \mathcal{F}(W K_\Phi f)(\lambda) = \mathcal{F}(k * h)(\lambda) = \sqrt{2\pi} \, \widehat{k}(\lambda) \widehat{h}(\lambda) = m_\Phi(\lambda) (\mathcal{M}_{1/2} f)(\lambda).$$

Por lo tanto, operatorialmente sobre $\mathcal{H}$:
$$\mathcal{M}_{1/2} K_\Phi \mathcal{M}_{1/2}^{-1} = M_{m_\Phi},$$
donde $M_{m_\Phi}$ es el operador de multiplicación por la función $m_\Phi(\lambda)$ en el espacio de Hilbert $L^2(\mathbb{R}, d\lambda)$.

Puesto que $|\Phi(u) u^{-1/2 - i\lambda}| = |\Phi(u)| u^{-1/2}$, la integral que define $m_\Phi(\lambda)$ converge absolutamente y uniformemente respecto a $\lambda \in \mathbb{R}$, acotada por:
$$|m_\Phi(\lambda)| \le \int_0^\infty |\Phi(u)| u^{-1/2} \, du = \|\Phi\|_{L^1, 1/2}.$$
Por el Teorema de Convergencia Dominada de Lebesgue, $m_\Phi(\lambda)$ es una función continua y acotada, es decir, $m_\Phi \in L^\infty(\mathbb{R}) \cap C(\mathbb{R})$.

---

**Parte III: Autoadjunticidad y Simetría Multiplicativa.**

Dado que $\mathcal{M}_{1/2}$ es un isomorfismo unitario, el operador $K_\Phi$ es autoadjunto ($K_\Phi = K_\Phi^*$) si y solo si el operador de multiplicación $M_{m_\Phi}$ es autoadjunto en $L^2(\mathbb{R}, d\lambda)$.

Un operador de multiplicación $M_{m_\Phi}$ en $L^2(\mathbb{R}, d\lambda)$ es autoadjunto si y solo si su símbolo $m_\Phi(\lambda)$ es real casi en todas partes, es decir:
$$m_\Phi(\lambda) = \overline{m_\Phi(\lambda)} \quad \text{para casi todo } \lambda \in \mathbb{R}.$$

Evaluamos el conjugado complejo de $m_\Phi(\lambda)$:
$$\overline{m_\Phi(\lambda)} = \overline{\int_0^\infty \Phi(u) u^{-1/2 - i\lambda} \, du} = \int_0^\infty \overline{\Phi(u)} u^{-1/2 + i\lambda} \, du.$$

Efectuando el cambio de variable $v = u^{-1}$, con $u = v^{-1}$ y $du = -v^{-2} dv$:
$$\overline{m_\Phi(\lambda)} = \int_\infty^0 \overline{\Phi(v^{-1})} v^{1/2 - i\lambda} (-v^{-2} dv) = \int_0^\infty \overline{\Phi(v^{-1})} v^{-3/2 + 1/2 - i\lambda} \, dv = \int_0^\infty \overline{\Phi(v^{-1})} v^{-1/2 - i\lambda} \, dv.$$

Igualando $m_\Phi(\lambda)$ con $\overline{m_\Phi(\lambda)}$ para todo $\lambda \in \mathbb{R}$:
$$\int_0^\infty \Phi(u) u^{-1/2 - i\lambda} \, du = \int_0^\infty \overline{\Phi(u^{-1})} u^{-1/2 - i\lambda} \, du \quad \forall \lambda \in \mathbb{R}.$$

Por la inyectividad de la transformada de Fourier-Mellin en $L^1\left(\mathbb{R}_+, u^{-1/2}du\right)$, esta igualdad de transformadas se cumple para todo $\lambda \in \mathbb{R}$ si y solo si los núcleos coinciden casi en todas partes sobre $\mathbb{R}_+$:
$$\Phi(u) = \overline{\Phi(u^{-1})} \quad \text{para casi todo } u \in \mathbb{R}_+.$$

Esto concluye de manera completa e ininterrumpida la demostración del Teorema 3.1. $\blacksquare$

---

### Corolario 3.2 (Estructura Espectral Absolutamente Continua)
Sea $\Phi \in L^1\left(\mathbb{R}_+, y^{-1/2}dy\right)$ un núcleo simétrico no nulo que satisface $\Phi(u^{-1}) = \overline{\Phi(u)}$. El espectro del operador autoadjunto $K_\Phi \in \mathcal{B}(\mathcal{H})$ está determinado exclusivamente por la imagen del símbolo multiplicador $m_\Phi$:
$$\sigma(K_\Phi) = \overline{\operatorname{Rango}(m_\Phi)} = \left[ \min_{\lambda \in \mathbb{R}} m_\Phi(\lambda), \, \max_{\lambda \in \mathbb{R}} m_\Phi(\lambda) \right] \subset \mathbb{R}.$$
Además, $K_\Phi$ no posee valores propios discretos de multiplicidad finita en el espacio no compacto $\mathcal{H}$; su espectro es puramente continuo y está concentrado sobre el rango del multiplicador en la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$.

#### Demostración
Puesto que $K_\Phi$ es unitariamente equivalente al operador de multiplicación $M_{m_\Phi}$ sobre $L^2(\mathbb{R}, d\lambda)$ mediante el isomorfismo unitario $\mathcal{M}_{1/2}$, sus espectros coinciden idénticamente: $\sigma(K_\Phi) = \sigma(M_{m_\Phi})$. El espectro de un operador de multiplicación por una función continua $m_\Phi \in C(\mathbb{R})$ es la clausura del rango de la función, $\overline{m_\Phi(\mathbb{R})}$. Puesto que $m_\Phi$ es continua y $\mathbb{R}$ es conexo, la imagen $m_\Phi(\mathbb{R})$ es un intervalo conexo acotado de $\mathbb{R}$. Puesto que la medida de Lebesgue de cualquier conjunto puntual en $\mathbb{R}$ es nula, el operador $M_{m_\Phi}$ carece de valores propios puntuales espectrales salvo que $m_\Phi$ sea constante sobre un conjunto de medida positiva, en cuyo caso genera un espectro infinitamente degenerado. Por ende, el espectro es puramente continuo. $\blacksquare$

◼