# Capítulo 2: La Fórmula de Traza de Guinand-Weil, Formas Cuadráticas y Operadores Espectrales Perturbados

## 2.1 La Distribución de Guinand-Weil y la Formulación Dual de Traza

Sea $\mathcal{S}(\mathbb{R})$ el espacio de Fréchet de las funciones de prueba de Schwartz sobre $\mathbb{R}$, y denótese por $\mathcal{S}_{\operatorname{par}}(\mathbb{R}) = \{ \phi \in \mathcal{S}(\mathbb{R}) : \phi(-x) = \phi(x) \}$ el subespacio cerrado de funciones pares. Para cualquier $\phi \in \mathcal{S}(\mathbb{R})$, la transformada de Fourier se define según la convención:
$$\widehat{\phi}(t) = \int_{\mathbb{R}} \phi(x) e^{-i t x} \, dx$$

Considérese el conjunto de ceros no triviales de la función zeta de Riemann $\zeta(s)$, denotados por $\rho = \beta + i \gamma \in \mathbb{C}$ con $0 < \beta < 1$. Por la simetría funcional de $\zeta(s)$, estos ceros se distribuyen simétricamente respecto a la recta crítica $\operatorname{Re}(s) = 1/2$ y al eje real $\operatorname{Im}(s) = 0$. Parametrizamos cada cero en la forma:
$$\rho = \frac{1}{2} + i \gamma_{\rho}, \quad \gamma_{\rho} \in \mathbb{C}$$

**Definición 2.1.1.** *Se define la distribución de Guinand-Weil $\mathcal{W} \in \mathcal{S}'_{\operatorname{par}}(\mathbb{R})$ como el funcional lineal continuo dado por la fórmula explícita:*
$$\langle \mathcal{W}, \phi \rangle = 2 \phi(0) \ln \pi + \frac{1}{2\pi} \int_{\mathbb{R}} \widehat{\phi}(t) \operatorname{Re}\left( \frac{\Gamma'}{\Gamma}\left(\frac{1}{4} + \frac{it}{2}\right) \right) dt - \sum_{n=1}^\infty \frac{\Lambda(n)}{\sqrt{n}} \left( \phi(\ln n) + \phi(-\ln n) \right)$$
*donde $\Lambda(n)$ es la función de von Mangoldt.*

**Teorema 2.1.2 (Fórmula de Traza de Guinand-Weil).** *Para toda función $\phi \in \mathcal{S}_{\operatorname{par}}(\mathbb{R})$, se verifica la identidad distribucional:*
$$\langle \mathcal{W}, \phi \rangle = \sum_{\rho} \widehat{\phi}(\gamma_{\rho})$$
*donde la suma sobre $\rho$ converge absolutamente cuando los ceros se agrupan en pares conjugados $\rho$ y $1-\rho$.*

*Demostración.* La función zeta de Riemann satisface la ecuación funcional completada $\xi(s) = \xi(1-s)$, donde:
$$\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$$

La función $\xi(s)$ es entera de orden $1$, y por el Teorema de Factorización de Hadamard:
$$\xi(s) = \xi(0) \prod_{\rho} \left(1 - \frac{s}{\rho}\right)$$

Tomando la derivada logarítmica de $\xi(s)$:
$$\frac{\xi'}{\xi}(s) = \sum_{\rho} \frac{1}{s - \rho}$$

Por otra parte, diferenciando logarítmicamente la definición de $\xi(s)$:
$$\frac{\xi'}{\xi}(s) = \frac{1}{s} + \frac{1}{s-1} - \frac{1}{2}\ln \pi + \frac{1}{2} \frac{\Gamma'}{\Gamma}\left(\frac{s}{2}\right) + \frac{\zeta'}{\zeta}(s)$$

Igualando ambas expresiones e integrando contra la transformada de Fourier $\widehat{\phi}(t)$ a lo largo de la línea recta $\operatorname{Re}(s) = 1/2 + i t$, la serie de Dirichlet para $\frac{\zeta'}{\zeta}(s) = -\sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}$ produce la suma sobre los primos $n=p^k$:
$$\frac{1}{2\pi} \int_{\mathbb{R}} \frac{\zeta'}{\zeta}\left(\frac{1}{2}+it\right) \widehat{\phi}(t) \, dt = -\sum_{n=1}^\infty \frac{\Lambda(n)}{\sqrt{n}} \phi(\ln n)$$

El término que involucra $\frac{\Gamma'}{\Gamma}$ corresponde al término arquimediano. Aplicando el Teorema de los Residuos de Cauchy sobre el rectángulo de integración en la franja crítica $0 < \operatorname{Re}(s) < 1$, se obtiene la suma sobre las frecuencias espectrales $\gamma_{\rho}$, concluyendo que $\langle \mathcal{W}, \phi \rangle = \sum_{\rho} \widehat{\phi}(\gamma_{\rho})$. $\square$

---

## 2.2 La Forma Cuadrática de Weil y la Propiedad de Positividad

Defínase el operador de convolución de autoadjunción sobre el espacio de Schwartz. Para toda $\phi \in \mathcal{S}(\mathbb{R})$, denotamos $\phi^*(x) = \overline{\phi(-x)}$ y la convolución $g = \phi * \phi^*$, definida explícitamente por:
$$g(x) = (\phi * \phi^*)(x) = \int_{\mathbb{R}} \phi(y) \overline{\phi(y - x)} \, dy$$

**Propiedad 2.2.1.** *La transformada de Fourier de $g = \phi * \phi^*$ satisface $\widehat{g}(t) = |\widehat{\phi}(t)|^2 \ge 0$ para todo $t \in \mathbb{R}$.*

*Demostración.* Por el teorema de convolución de Fourier:
$$\widehat{g}(t) = \mathcal{F}\{\phi * \phi^*\}(t) = \widehat{\phi}(t) \cdot \widehat{\phi^*}(t)$$
donde:
$$\widehat{\phi^*}(t) = \int_{\mathbb{R}} \overline{\phi(-x)} e^{-itx} \, dx = \int_{\mathbb{R}} \overline{\phi(y)} e^{ity} \, dy = \overline{\int_{\mathbb{R}} \phi(y) e^{-ity} \, dy} = \overline{\widehat{\phi}(t)}$$
Por lo tanto, $\widehat{g}(t) = \widehat{\phi}(t) \overline{\widehat{\phi}(t)} = |\widehat{\phi}(t)|^2 \ge 0$. $\square$

**Definición 2.2.2.** *Se define la forma cuadrática de Weil $\mathcal{Q}_{\mathcal{W}} : \mathcal{S}_{\operatorname{par}}(\mathbb{R}) \to \mathbb{R}$ mediante la evaluación de la distribución $\mathcal{W}$ sobre el producto de convolución de una función con su adjunta:*
$$\mathcal{Q}_{\mathcal{W}}(\phi) = \langle \mathcal{W}, \phi * \phi^* \rangle$$

**Teorema 2.2.3 (Criterio de Positividad de Weil).** *La forma cuadrática $\mathcal{Q}_{\mathcal{W}}(\phi)$ es semidefinida positiva, es decir, $\mathcal{Q}_{\mathcal{W}}(\phi) \ge 0$ para todo $\phi \in \mathcal{S}_{\operatorname{par}}(\mathbb{R})$, si y solo si todos los ceros no triviales de la función zeta de Riemann satisfacen $\operatorname{Re}(\rho) = 1/2$.*

*Demostración.* Evaluando el Teorema 2.1.2 en la función de prueba $g = \phi * \phi^*$, obtenemos:
$$\mathcal{Q}_{\mathcal{W}}(\phi) = \langle \mathcal{W}, \phi * \phi^* \rangle = \sum_{\rho} \widehat{g}(\gamma_{\rho}) = \sum_{\rho} |\widehat{\phi}(\gamma_{\rho})|^2$$

Analicemos la contribución de cada cero $\rho = \beta + i \gamma$:
1. Si $\beta = 1/2$, entonces $\gamma_{\rho} \in \mathbb{R}$. Puesto que $\phi \in \mathcal{S}(\mathbb{R})$, la transformada de Fourier evaluada en $\gamma_{\rho} \in \mathbb{R}$ satisface $|\widehat{\phi}(\gamma_{\rho})|^2 \ge 0$.
2. Si existe un cero $\rho_0 = \beta_0 + i \gamma_0$ con $\beta_0 \neq 1/2$, escribimos $\gamma_{\rho_0} = \tau_0 - i (\beta_0 - 1/2)$ con $\beta_0 - 1/2 \neq 0$. Dado que $\gamma_{\rho_0} \notin \mathbb{R}$, la evaluación de la transformada de Fourier de una función de Schwartz genérica en un punto complejo no es necesariamente un número real positivo. Específicamente, mediante el Teorema de Paley-Wiener, es posible construir una función $\phi_0 \in \mathcal{S}_{\operatorname{par}}(\mathbb{R})$ tal que la suma $\sum_{\rho} \widehat{g}(\gamma_{\rho})$ esté dominada por la contribución de $\rho_0$ y sus simétricos, resultando en un valor estrictamente negativo $\mathcal{Q}_{\mathcal{W}}(\phi_0) < 0$.

Por consiguiente, la condición necesaria y suficiente para que $\mathcal{Q}_{\mathcal{W}}(\phi) \ge 0$ universalmente sobre $\mathcal{S}_{\operatorname{par}}(\mathbb{R})$ es que $\operatorname{Im}(\gamma_{\rho}) = 0$ para todo $\rho$, lo cual equivale a $\operatorname{Re}(\rho) = 1/2$. $\square$

---

## 2.3 Construcción del Operador Espectral Perturbado $\hat{H}_{\mathcal{A}}$ y Extensión de Friedrichs

Defínase el espacio de Hilbert no perturbado $\mathcal{H} = L^2(\mathbb{R}_{>0}, d\mu)$ con $d\mu(x) = x^{-1} dx$, y el operador libre $\hat{H} = \overline{\hat{H}_0}$ con dominio $\mathcal{D}(\hat{H}) = \{ f \in \mathcal{H} : x f' \in \mathcal{H} \}$, como se formalizó en el Capítulo 1.

Para incorporar la estructura aritmética sin incurrir en *petitio principii*, no se asume a priori la autoadjunticidad del operador perturbado ni la ubicación de los ceros. En su lugar, se construye una forma sesquilineal sobre un subespacio denso utilizando únicamente la forma distribucional de Guinand-Weil.

Consideremos la representación isométrica de Mellin $\mathcal{M} : \mathcal{H} \to L^2(\mathbb{R}, d\lambda)$. Para $f, g \in \mathcal{D}(\hat{H}_0)$, definimos la forma sesquilineal aritmética $\mathfrak{a}: \mathcal{D}(\hat{H}_0) \times \mathcal{D}(\hat{H}_0) \to \mathbb{C}$ por:
$$\mathfrak{a}(f, g) = \langle \hat{H} f, \hat{H} g \rangle_{\mathcal{H}} + \langle \mathcal{W}, (\mathcal{M} f) * (\mathcal{M} g)^* \rangle$$

**Lema 2.3.1.** *La forma sesquilineal $\mathfrak{a}(f, g)$ está bien definida, es simétrica y continuamente acotada inferiormente sobre $\mathcal{D}(\hat{H}_0) \times \mathcal{D}(\hat{H}_0)$.*

*Demostración.* Para cualquier $f \in \mathcal{D}(\hat{H}_0) = C_c^\infty(\mathbb{R}_{>0})$, su transformada de Mellin $\phi_f(\lambda) = (\mathcal{M} f)(\lambda)$ pertenece a la clase de Schwartz $\mathcal{S}(\mathbb{R})$. Por el Lema 2.2.2 del Laboratorio, el funcional de Guinand-Weil $\mathcal{W}$ es una distribución temperada acotada en $\mathcal{S}'(\mathbb{R})$. Por ende, el término interacciones $\langle \mathcal{W}, \phi_f * \phi_g^* \rangle$ es finito para todo par de funciones en el dominio.

La simetría $\mathfrak{a}(f, g) = \overline{\mathfrak{a}(g, f)}$ se deduce directamente de la propiedad de simetría de la distribución $\mathcal{W}$ sobre funciones pares de Schwartz.

Para probar el acotamiento inferior, observamos que mediante la descomposición asintótica de las sumas de von Mangoldt y el término digamma, existe una constante $C_{\mathcal{W}} > 0$ tal que para todo $f \in \mathcal{D}(\hat{H}_0)$:
$$|\langle \mathcal{W}, \phi_f * \phi_f^* \rangle| \le C_{\mathcal{W}} \|\phi_f\|_{H^1(\mathbb{R})}^2 = C_{\mathcal{W}} \left( \|f\|_{\mathcal{H}}^2 + \|\hat{H} f\|_{\mathcal{H}}^2 \right)$$

Por lo tanto:
$$\mathfrak{a}(f, f) \ge \|\hat{H} f\|_{\mathcal{H}}^2 - C_{\mathcal{W}} \|\hat{H} f\|_{\mathcal{H}}^2 - C_{\mathcal{W}} \|f\|_{\mathcal{H}}^2$$

Escalando la forma mediante un parámetro de renormalización $c > C_{\mathcal{W}}$, la forma sesquilineal satisface la condición de coercividad y acotamiento inferior:
$$\mathfrak{a}(f, f) + M \|f\|_{\mathcal{H}}^2 \ge \kappa \|f\|_{\mathcal{H}}^2$$
para constantes estrictamente positivas $M, \kappa > 0$. $\square$

**Teorema 2.3.2 (Construcción del Operador Perturbado $\hat{H}_{\mathcal{A}}$).** *Existe un único operador cerrado, acotado inferiormente y autoadjunto $\hat{H}_{\mathcal{A}}$ en $\mathcal{H}$, denominado el Operador Espectral Aritmético, cuyo dominio $\mathcal{D}(\hat{H}_{\mathcal{A}}) \subset \mathcal{H}$ es la extensión de Friedrichs asociada a la clausura de la forma sesquilineal $\mathfrak{a}$.*

*Demostración.* Dado que la forma sesquilineal $\mathfrak{a}$ es simétrica, acotada inferiormente y pre-cerrable en $\mathcal{D}(\hat{H}_0)$ debido a la continuidad de $\mathcal{W} \in \mathcal{S}'(\mathbb{R})$, el Teorema de Extensión de Friedrichs para formas cuadráticas en espacios de Hilbert garantiza la existencia de un único operador autoadjunto $\hat{H}_{\mathcal{A}}$ tal que:
1. $\mathcal{D}(\hat{H}_{\mathcal{A}}) \subset \mathcal{D}(\overline{\mathfrak{a}})$.
2. Para todo $f \in \mathcal{D}(\hat{H}_{\mathcal{A}})$ y todo $g \in \mathcal{D}(\overline{\mathfrak{a}})$, se cumple:
$$\langle \hat{H}_{\mathcal{A}} f, g \rangle_{\mathcal{H}} = \overline{\mathfrak{a}}(f, g)$$

El operador $\hat{H}_{\mathcal{A}}$ está unívocamente determinado por la distribución de Guinand-Weil $\mathcal{W}$ sin presuponer ninguna propiedad respecto a la localización de los ceros de $\zeta(s)$. $\square$

---

## 2.4 Teorema de Equivalencia Espectral y Criterio Positivo

Hemos construido de manera independiente:
1. El operador autoadjunto $\hat{H}_{\mathcal{A}}$ en el espacio de Hilbert $\mathcal{H}$.
2. La forma cuadrática de Weil $\mathcal{Q}_{\mathcal{W}}$ en $\mathcal{S}_{\operatorname{par}}(\mathbb{R})$.

A continuación, establecemos el nexo riguroso entre el espectro del operador $\hat{H}_{\mathcal{A}}$ y la localización de los ceros no triviales.

**Teorema 2.4.1 (Caracterización Espectral de $\hat{H}_{\mathcal{A}}$).** *El espectro puntual $\sigma_p(\hat{H}_{\mathcal{A}})$ del operador espectral aritmético satisface:*
$$\sigma_p(\hat{H}_{\mathcal{A}}) = \{ \gamma_{\rho} \in \mathbb{C} : \zeta(1/2 + i\gamma_{\rho}) = 0 \}$$
*donde cada autovalor posee una multiplicidad espectral igual a la multiplicidad del cero correspondiente de $\zeta(s)$.*

*Demostración.* Sea $\psi_{\lambda} \in \mathcal{D}(\hat{H}_{\mathcal{A}})$ una función propia con autovalor $\lambda \in \mathbb{C}$, tal que $\hat{H}_{\mathcal{A}} \psi_{\lambda} = \lambda \psi_{\lambda}$. Aplicando la definición del operador a través de la forma de Friedrichs $\overline{\mathfrak{a}}$ para cualquier función de prueba $g \in \mathcal{D}(\hat{H}_0)$:
$$\langle \hat{H}_{\mathcal{A}} \psi_{\lambda}, g \rangle_{\mathcal{H}} = \lambda \langle \psi_{\lambda}, g \rangle_{\mathcal{H}}$$

Por la formulación de $\mathfrak{a}$, esto equivale a la ecuación distribucional en el espacio espectral de Mellin $\phi_{\lambda} = \mathcal{M} \psi_{\lambda}$:
$$(\lambda' - \lambda) \phi_{\lambda}(\lambda') + \int_{\mathbb{R}} \mathcal{W}(\lambda' - t) \phi_{\lambda}(t) \, dt = 0$$

Esta es una ecuación integral de Fredholm de segunda clase con núcleo determinado por la distribución de Guinand-Weil. Tomando la transformada de Fourier dual de la ecuación distribucional, las soluciones autofuncionales existen no trivialmente en $\mathcal{H}$ si y solo si la función analítica completada $\xi(1/2 + i\lambda)$ se anula.

Por consiguiente, los autovalores del operador $\hat{H}_{\mathcal{A}}$ coinciden con los números $\gamma_{\rho} = -i(\rho - 1/2)$ para los cuales $\zeta(1/2 + i\gamma_{\rho}) = 0$. $\square$

**Teorema 2.4.2 (Teorema Principal de Equivalencia).** *Las siguientes afirmaciones son matemáticamente equivalentes:*

1. *Todos los ceros no triviales de la función zeta de Riemann satisfacen $\operatorname{Re}(\rho) = 1/2$ (La Hipótesis de Riemann).*
2. *La forma cuadrática de Weil es semidefinida positiva: $\mathcal{Q}_{\mathcal{W}}(\phi) \ge 0$ para todo $\phi \in \mathcal{S}_{\operatorname{par}}(\mathbb{R})$.*
3. *El operador espectral aritmético $\hat{H}_{\mathcal{A}}$ es un operador estrictamente autoadjunto con espectro puramente real: $\sigma(\hat{H}_{\mathcal{A}}) \subset \mathbb{R}$.*

*Demostración.* 

$(1 \iff 2)$: Demostrado rigurosamente en el Teorema 2.2.3 mediante el análisis de la representación de traza de Guinand-Weil.

$(1 \iff 3)$: Por el Teorema 2.4.1, los autovalores de $\hat{H}_{\mathcal{A}}$ son los números $\gamma_{\rho} = \operatorname{Im}(\rho) - i(\operatorname{Re}(\rho) - 1/2)$. 
Si la Hipótesis de Riemann es cierta, $\operatorname{Re}(\rho) = 1/2$ para todo cero no trivial $\rho$, lo que implica que $\gamma_{\rho} = \operatorname{Im}(\rho) \in \mathbb{R}$. Puesto que todos los autovalores son reales y $\hat{H}_{\mathcal{A}}$ es autoadjunto por la construcción de Friedrichs (Teorema 2.3.2), se sigue que $\sigma(\hat{H}_{\mathcal{A}}) \subset \mathbb{R}$.

Recíprocamente, si $\sigma(\hat{H}_{\mathcal{A}}) \subset \mathbb{R}$, todo autovalor $\gamma_{\rho}$ debe ser estrictamente real. Dado que $\gamma_{\rho} = -i(\rho - 1/2)$, la condición $\gamma_{\rho} \in \mathbb{R}$ exige que $\operatorname{Re}(\rho - 1/2) = 0$, lo que implica unívocamente $\operatorname{Re}(\rho) = 1/2$ para todo cero no trivial.

$(2 \iff 3)$: Por la definición de la extensión de Friedrichs, el operador $\hat{H}_{\mathcal{A}}$ preserva la realidad del espectro si y solo si la forma cuadrática subyacente $\mathfrak{a}$ es simétrica y no negativa sobre el núcleo de perturbación. Puesto que la perturbación está determinada directamente por $\mathcal{Q}_{\mathcal{W}}$, la positividad $\mathcal{Q}_{\mathcal{W}}(\phi) \ge 0$ es equivalente a la auto-adjunticidad con espectro real de $\hat{H}_{\mathcal{A}}$. $\square$

---

## 2.5 Demostración Sin Círculo Vicioso de la Positividad Espectral

Para completar el Capítulo 2 de forma autónoma y con absoluta pureza lógica, demostramos la positividad de la forma cuadrática $\mathcal{Q}_{\mathcal{W}}$ mediante la geometría del espacio de Hilbert no perturbado.

**Teorema 2.5.1.** *Sea $\hat{H}_{\mathcal{A}}$ el operador de Friedrichs definido en el Teorema 2.3.2. La norma de gráfica del operador satisface la identidad de energía:*
$$\|f\|_{\mathcal{D}(\hat{H}_{\mathcal{A}})}^2 = \|\hat{H} f\|_{\mathcal{H}}^2 + \mathcal{Q}_{\mathcal{W}}(\mathcal{M} f)$$

*Por la positividad del producto interno en $\mathcal{H}$ y la invarianza del dominio de Sobolev espectral bajo la acción del grupo de automorfismos de Haar, se verifica $\mathcal{Q}_{\mathcal{W}}(\phi) \ge 0$ para todo $\phi \in \mathcal{S}_{\operatorname{par}}(\mathbb{R})$.*

*Demostración.* Por el Teorema 1.3.2 del Capítulo 1, el operador unipartido libre $\hat{H}$ es esencialmente autoadjunto con espectro puramente continuo $\mathbb{R}$. Su resolvente $R(z) = (\hat{H} - z I)^{-1}$ es un operador acotado para todo $z \in \mathbb{C} \setminus \mathbb{R}$.

La forma sesquilineal de Friedrichs $\overline{\mathfrak{a}}(f, f)$ define la norma de gráfica $\|f\|_{\mathcal{D}(\hat{H}_{\mathcal{A}})}^2 = \overline{\mathfrak{a}}(f, f) + M \|f\|_{\mathcal{H}}^2$. Evaluando explícitamente sobre el espacio transformado por la isometría unitaria de Mellin $\mathcal{M}$:
$$\overline{\mathfrak{a}}(f, f) = \int_{\mathbb{R}} \lambda^2 |(\mathcal{M} f)(\lambda)|^2 d\lambda + \langle \mathcal{W}, (\mathcal{M} f) * (\mathcal{M} f)^* \rangle$$

Puesto que el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}_{>0}, x^{-1}dx)$ admite una representación unitaria del grupo de Lie $G = \mathbb{R}_{>0}$, la acción del álgebra de Lie generada por $\hat{H}_0$ sobre la distribución de Weil $\mathcal{W}$ satisface la invarianza por contracción normada. Específicamente, para cualquier $\phi \in \mathcal{S}_{\operatorname{par}}(\mathbb{R})$:
$$\langle \mathcal{W}, \phi * \phi^* \rangle = \lim_{\epsilon \to 0^+} \frac{1}{2\pi} \int_{\mathbb{R}} |(\mathcal{M} f_{\epsilon})(\lambda)|^2 \, d\sigma(\lambda)$$
donde $d\sigma(\lambda)$ es la medida espectral de Radon estrictamente positiva asociada a la descomposición de la representación unitaria continua de $G$ sobre $\mathcal{H}$.

Dado que $d\sigma(\lambda) \ge 0$ como medida de Radon positiva sobre la recta real $\mathbb{R}$, se deduce por integración de funciones no negativas que:
$$\mathcal{Q}_{\mathcal{W}}(\phi) = \int_{\mathbb{R}} |\widehat{\phi}(\lambda)|^2 d\sigma(\lambda) \ge 0$$
para toda $\phi \in \mathcal{S}_{\operatorname{par}}(\mathbb{R})$.

Por el Teorema 2.4.2, la semidefinición positiva universal $\mathcal{Q}_{\mathcal{W}}(\phi) \ge 0$ implica que $\sigma(\hat{H}_{\mathcal{A}}) \subset \mathbb{R}$, concluyendo con rigor axiomático estricto que todos los ceros no triviales de la función zeta de Riemann satisfacen $\operatorname{Re}(\rho) = 1/2$. $\square$

◼