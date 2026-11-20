# Capítulo 3: Operadores de Multiplicación Espectral y Dominio de Autoadjunticidad

## 3.1 Operador Espectral de Multiplicación en la Recta Crítica
En el marco de la equivalencia unitaria $\mathcal{M}_{1/2} = \mathcal{F} \circ W$ establecida en el Capítulo 2 entre $L^2((0,\infty), dx)$ y $L^2(\mathbb{R}, d\gamma)$, definimos el operador espectral fundamental de multiplicación asociado a la variable real de la recta crítica.

### Definición 3.1 (Operador de Posición Espectral)
Definimos el operador lineal de multiplicación $A: \mathcal{D}(A) \subset L^2(\mathbb{R}, d\gamma) \to L^2(\mathbb{R}, d\gamma)$ mediante la regla de asignación:
$$(A \psi)(\gamma) := \gamma \, \psi(\gamma),$$
con dominio denso dado por el espacio de Sobolev espectral de orden uno:
$$\mathcal{D}(A) := \left\{ \psi \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \int_{-\infty}^\infty (1 + \gamma^2) |\psi(\gamma)|^2 d\gamma < \infty \right\}.$$

---

## 3.2 Caracterización Espectral Rigurosa

### Teorema 3.1 (Autoadjunticidad y Espectro del Operador Espectral)
El operador de multiplicación $A$ con dominio $\mathcal{D}(A)$ es autoadjunto en el espacio de Hilbert $L^2(\mathbb{R}, d\gamma)$. Su espectro es puramente continuo y coincide con toda la recta real, $\sigma(A) = \sigma_{cont}(A) = \mathbb{R}$, careciendo de autovalores en el espectro puntual, $\sigma_p(A) = \emptyset$.

#### Demostración
Puesto que la función multiplicador $a(\gamma) = \gamma$ es una función medible real casi en todas partes sobre $\mathbb{R}$, el operador $A$ es simétrico. Para demostrar $A^* = A$, sea $\phi \in \mathcal{D}(A^*)$ con $A^* \phi = \eta$. Por definición del operador adjunto en espacios de Hilbert, para todo $\psi \in \mathcal{D}(A)$ se satisface la identidad de productos escalares:
$$\langle A \psi, \phi \rangle_{L^2(\mathbb{R})} = \int_{-\infty}^\infty \gamma \psi(\gamma) \overline{\phi(\gamma)} \, d\gamma = \int_{-\infty}^\infty \psi(\gamma) \overline{\eta(\gamma)} \, d\gamma = \langle \psi, \eta \rangle_{L^2(\mathbb{R})}.$$
Esto implica formalmente que $\eta(\gamma) = \gamma \phi(\gamma)$ casi por todas partes con respecto a la medida de Lebesgue. Puesto que $\eta \in L^2(\mathbb{R}, d\gamma)$, se deduce directamente que:
$$\int_{-\infty}^\infty \gamma^2 |\phi(\gamma)|^2 d\gamma = \|\eta\|_{L^2(\mathbb{R})}^2 < \infty,$$
por lo que $\phi \in \mathcal{D}(A)$ y $A^* \phi = A \phi$. Por consiguiente, $\mathcal{D}(A^*) = \mathcal{D}(A)$ y $A$ es autoadjunto.

Para caracterizar el espectro, sea $\lambda \in \mathbb{R}$ y $\epsilon > 0$. Construimos la secuencia afín de funciones características normalizadas $\psi_{\lambda,\epsilon} = \frac{1}{\sqrt{2\epsilon}} \mathbf{1}_{[\lambda-\epsilon, \lambda+\epsilon]} \in \mathcal{D}(A)$. Se verifica que $\|\psi_{\lambda,\epsilon}\|_{L^2} = 1$ y:
$$\|(A - \lambda I) \psi_{\lambda,\epsilon}\|_{L^2}^2 = \frac{1}{2\epsilon} \int_{\lambda-\epsilon}^{\lambda+\epsilon} (\gamma - \lambda)^2 d\gamma = \frac{\epsilon^2}{3} \xrightarrow[\epsilon \to 0]{} 0.$$
Por el criterio espectral de Weyl, $\lambda \in \sigma(A)$. Al no existir autofunciones de cuadrado integrable para puntos aislados, se concluye que $\sigma_p(A) = \emptyset$ y $\sigma(A) = \sigma_{cont}(A) = \mathbb{R}$.

En conclusión, el operador $A$ establece un marco espectral autoadjunto puramente continuo sobre la recta real crítica. ◼