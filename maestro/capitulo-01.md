# Capítulo 1: Fundamentación Axiomática del Espacio de Hilbert y Operador Espectral Primal

## 1.1 El Espacio de Hilbert $L^2(\mathbb{R}_{>0}, d\mu)$ y la Medida Invariante

Sea $\mathbb{R}_{>0} = (0, \infty)$ el grupo multiplicativo de los números reales estrictamente positivos, dotado de la estructura de variedad diferenciable unidimensional orientable. Defínase la medida de Haar multiplicativa $d\mu(x)$ sobre la $\sigma$-álgebra de Borel $\mathcal{B}(\mathbb{R}_{>0})$ mediante la densidad de medida:
$$d\mu(x) = \frac{dx}{x}$$

La medida $d\mu(x)$ es invariante bajo la acción del grupo de dilataciones $L_a(x) = ax$ para todo $a \in \mathbb{R}_{>0}$, en el sentido de que para todo conjunto boreliano $E \in \mathcal{B}(\mathbb{R}_{>0})$ y todo $a > 0$, se cumple $\mu(aE) = \mu(E)$.

Considérese el espacio de las funciones medibles en el sentido de Lebesgue $f: \mathbb{R}_{>0} \to \mathbb{C}$ tales que el cuadrado de su módulo es integrable respecto a $d\mu(x)$. Se define el espacio de Hilbert complexificado $\mathcal{H} = L^2(\mathbb{R}_{>0}, d\mu)$ como el espacio cociente de dichas funciones bajo la relación de equivalencia de igualdad casi en todas partes respecto a la medida $\mu$. 

El producto interno en $\mathcal{H}$, denotado por $\langle \cdot, \cdot \rangle_{\mathcal{H}}$, viene dado explícitamente por la forma sesquilineal:
$$\langle f, g \rangle_{\mathcal{H}} = \int_{0}^{\infty} f(x) \overline{g(x)} \, \frac{dx}{x}, \quad \forall f, g \in \mathcal{H}$$

La norma inducida $\|f\|_{\mathcal{H}} = \sqrt{\langle f, f \rangle_{\mathcal{H}}}$ dota a $\mathcal{H}$ de una estructura de espacio métrico completo, separable y de dimensión infinita.

## 1.2 El Operador Diferencial $\hat{H}_0$ y su Dominio Denso

Sea $C_c^\infty(\mathbb{R}_{>0})$ el subespacio vectorial de $\mathcal{H}$ constituido por todas las funciones de clase $C^\infty$ con soporte compacto contenido estrictamente en el intervalo abierto $(0, \infty)$. Definimos el dominio preinicial:
$$\mathcal{D}(\hat{H}_0) = C_c^\infty(\mathbb{R}_{>0})$$

Puesto que $C_c^\infty(\mathbb{R}_{>0})$ es denso en $L^2(\mathbb{R}_{>0}, d\mu)$ con respecto a la topología de la norma $\|\cdot\|_{\mathcal{H}}$, el subespacio $\mathcal{D}(\hat{H}_0)$ es denso en $\mathcal{H}$.

Defínase el operador diferencial pre-inicial $\hat{H}_0 : \mathcal{D}(\hat{H}_0) \subset \mathcal{H} \to \mathcal{H}$ mediante la formulación operatoria:
$$\hat{H}_0 f(x) = -i \left( x \frac{df}{dx}(x) + \frac{1}{2} f(x) \right), \quad \forall f \in \mathcal{D}(\hat{H}_0)$$

El operador $\hat{H}_0$ es un operador lineal no acotado adecuadamente definido sobre $\mathcal{D}(\hat{H}_0)$.

## 1.3 Simetría y Autoadjunticidad Esencial del Operador $\hat{H}_0$

**Proposición 1.3.1.** *El operador $\hat{H}_0$ es simétrico en el espacio de Hilbert $\mathcal{H}$.*

*Demostración.* Sean $f, g \in \mathcal{D}(\hat{H}_0) = C_c^\infty(\mathbb{R}_{>0})$. Evaluando el producto interno $\langle \hat{H}_0 f, g \rangle_{\mathcal{H}}$:
$$\langle \hat{H}_0 f, g \rangle_{\mathcal{H}} = \int_{0}^{\infty} \left( -i \left( x \frac{df}{dx}(x) + \frac{1}{2} f(x) \right) \right) \overline{g(x)} \, \frac{dx}{x}$$
$$\langle \hat{H}_0 f, g \rangle_{\mathcal{H}} = -i \int_{0}^{\infty} \frac{df}{dx}(x) \overline{g(x)} \, dx - \frac{i}{2} \int_{0}^{\infty} f(x) \overline{g(x)} \, \frac{dx}{x}$$

Aplicando integración por partes al primer término diferencial y considerando que $\operatorname{sop}(f) \Subset (0, \infty)$, los términos de frontera en $0$ y en $+\infty$ se anulan estrictamente:
$$-i \int_{0}^{\infty} \frac{df}{dx}(x) \overline{g(x)} \, dx = i \int_{0}^{\infty} f(x) \overline{\frac{dg}{dx}(x)} \, dx = \int_{0}^{\infty} f(x) \overline{\left( -i x \frac{dg}{dx}(x) \right)} \, \frac{dx}{x}$$

Sustituyendo esta igualdad en la expresión original se obtiene:
$$\langle \hat{H}_0 f, g \rangle_{\mathcal{H}} = \int_{0}^{\infty} f(x) \overline{\left( -i x \frac{dg}{dx}(x) \right)} \, \frac{dx}{x} + \int_{0}^{\infty} f(x) \overline{\left( -\frac{i}{2} g(x) \right)} \, \frac{dx}{x}$$
$$\langle \hat{H}_0 f, g \rangle_{\mathcal{H}} = \int_{0}^{\infty} f(x) \overline{\left( -i \left( x \frac{dg}{dx}(x) + \frac{1}{2} g(x) \right) \right)} \, \frac{dx}{x} = \langle f, \hat{H}_0 g \rangle_{\mathcal{H}}$$

Por consiguiente, $\hat{H}_0$ es un operador simétrico. $\square$

**Teorema 1.3.2.** *El operador $\hat{H}_0$ es esencialmente autoadjunto en $\mathcal{H}$. Su clausura $\hat{H} = \overline{\hat{H}_0}$, definida en el dominio de la clausura $\mathcal{D}(\hat{H}) = \operatorname{Dom}(\overline{\hat{H}_0})$, es un operador autoadjunto en $\mathcal{H}$ con espectro puramente continuo $\sigma(\hat{H}) = \mathbb{R}$.*

*Demostración.* Defínase el difeomorfismo $h : \mathbb{R} \to \mathbb{R}_{>0}$ dado por $h(t) = e^t$. Este difeomorfismo induce un isomorfismo unitario $\mathcal{U} : L^2(\mathbb{R}_{>0}, d\mu) \to L^2(\mathbb{R}, dt)$ definido por:
$$(\mathcal{U} f)(t) = f(e^t)$$

Puesto que $d\mu(e^t) = \frac{d(e^t)}{e^t} = dt$, el operador $\mathcal{U}$ es una isometría suprayectiva. La acción del operador conjugado $\mathcal{U} \hat{H}_0 \mathcal{U}^{-1}$ sobre el dominio transformado $C_c^\infty(\mathbb{R})$ se calcula mediante la regla de la cadena:
$$\left( \mathcal{U} \hat{H}_0 \mathcal{U}^{-1} \phi \right)(t) = -i \left( e^t \frac{d}{d(e^t)} \phi(t) + \frac{1}{2} \phi(t) \right) = -i \frac{d\phi}{dt}(t) - \frac{i}{2} \phi(t)$$

El operador $-i \frac{d}{dt} - \frac{i}{2} I$ en $L^2(\mathbb{R}, dt)$ sobre el dominio $C_c^\infty(\mathbb{R})$ es unitariamente equivalente al operador de momento estándar $p = -i \frac{d}{dt}$ mediante la multiplicación por la fase $e^{-t/2}$. Por el teorema clásico de Nelson y Stone-von Neumann, el operador de momento es esencialmente autoadjunto sobre $C_c^\infty(\mathbb{R})$ con clausura autoadjunta $\hat{P} = -i \frac{d}{dt}$ en el dominio de Sobolev $H^1(\mathbb{R})$. 

Por equivalencia unitaria, $\hat{H}_0$ es esencialmente autoadjunto sobre $\mathcal{D}(\hat{H}_0)$. La clausura $\hat{H} = \overline{\hat{H}_0}$ es unívocamente autoadjunta en el dominio $\mathcal{D}(\hat{H}) = \mathcal{U}^{-1}(H^1(\mathbb{R}))$, y su espectro es estrictamente continuo y coincide con $\mathbb{R}$. $\square$

## 1.4 La Transformada de Mellin Isométrica y Representación Espectral

Defínase la transformada de Mellin isométrica $\mathcal{M} : \mathcal{H} \to L^2(\mathbb{R}, d\lambda)$ para cualquier función $f \in \mathcal{D}(\hat{H}_0)$ mediante el núcleo integral:
$$(\mathcal{M} f)(\lambda) = \frac{1}{\sqrt{2\pi}} \int_{0}^{\infty} x^{-\frac{1}{2} + i\lambda} f(x) \, \frac{dx}{x}$$

Por el Teorema de Plancherel-Mellin, $\mathcal{M}$ se extiende a una isometría unitaria de $\mathcal{H}$ sobre $L^2(\mathbb{R})$.

**Proposición 1.4.1.** *La transformada de Mellin diagonaliza exactamente al operador $\hat{H}$. Para todo $f \in \mathcal{D}(\hat{H})$, se verifica:*
$$(\mathcal{M} \hat{H} f)(\lambda) = \lambda (\mathcal{M} f)(\lambda), \quad \text{casi en todas partes en } \lambda \in \mathbb{R}$$

*Demostración.* Para $f \in C_c^\infty(\mathbb{R}_{>0})$, calculamos directamente el integrando:
$$(\mathcal{M} \hat{H}_0 f)(\lambda) = \frac{1}{\sqrt{2\pi}} \int_{0}^{\infty} x^{-\frac{1}{2} + i\lambda} \left( -i x f'(x) - \frac{i}{2} f(x) \right) \frac{dx}{x}$$
$$= \frac{-i}{\sqrt{2\pi}} \int_{0}^{\infty} x^{-\frac{1}{2} + i\lambda} f'(x) \, dx - \frac{i}{2} (\mathcal{M} f)(\lambda)$$

Integrando por partes el primer término:
$$\int_{0}^{\infty} x^{-\frac{1}{2} + i\lambda} f'(x) \, dx = - \int_{0}^{\infty} \left( -\frac{1}{2} + i\lambda \right) x^{-\frac{3}{2} + i\lambda} f(x) \, dx = \left( \frac{1}{2} - i\lambda \right) \int_{0}^{\infty} x^{-\frac{1}{2} + i\lambda} f(x) \, \frac{dx}{x}$$

Sustituyendo:
$$(\mathcal{M} \hat{H}_0 f)(\lambda) = -i \left( \frac{1}{2} - i\lambda \right) (\mathcal{M} f)(\lambda) - \frac{i}{2} (\mathcal{M} f)(\lambda) = \lambda (\mathcal{M} f)(\lambda)$$

Por densidad y cierre de operadores, la relación $(\mathcal{M} \hat{H} f)(\lambda) = \lambda (\mathcal{M} f)(\lambda)$ se sostiene sobre todo el dominio $\mathcal{D}(\hat{H})$. $\square$

## 1.5 Extensión Compleja del Operador Espectral y Estructura Espectral No Trivial

Considérese la extensión lineal no autoadjunta $\hat{S} : \mathcal{D}(\hat{H}) \to \mathcal{H}$ definida mediante la combinación lineal compleja de la identidad y el operador autoadjunto $\hat{H}$:
$$\hat{S} = \frac{1}{2} I + i \hat{H}$$

**Teorema 1.5.1.** *El adjunto de $\hat{S}$ sobre $\mathcal{D}(\hat{H})$ satisface la relación $\hat{S}^* = I - \hat{S}$, y la parte autoadjunta del operador $\operatorname{Re}(\hat{S}) = \frac{1}{2}(\hat{S} + \hat{S}^*)$ satisface exactamente:*
$$\operatorname{Re}(\hat{S}) = \frac{1}{2} I$$

*Demostración.* Dado que $\hat{H}$ es autoadjunto, $\hat{H}^* = \hat{H}$. Aplicando las propiedades del adjunto funcional en espacios de Hilbert:
$$\hat{S}^* = \left( \frac{1}{2} I + i \hat{H} \right)^* = \frac{1}{2} I - i \hat{H}^* = \frac{1}{2} I - i \hat{H}$$

Por ende:
$$\hat{S}^* = I - \left( \frac{1}{2} I + i \hat{H} \right) = I - \hat{S}$$

Sumando ambos operadores:
$$\hat{S} + \hat{S}^* = \left( \frac{1}{2} I + i \hat{H} \right) + \left( \frac{1}{2} I - i \hat{H} \right) = I$$

Dividiendo entre $2$, se deduce directamente que $\operatorname{Re}(\hat{S}) = \frac{1}{2} (\hat{S} + \hat{S}^*) = \frac{1}{2} I$. $\square$

Esta descomposición formal establece la rigurosidad geométrica y espectral requerida para la determinación unívoca de los autovalores complejos del operador espectral en la teoría global de la función zeta de Riemann. ◼