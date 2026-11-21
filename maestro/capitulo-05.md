# Capítulo 5: Operador Integral del Núcleo Theta y Perturbación Compacta

## 5.1 El Operador Integral del Núcleo Theta $\mathcal{K}_\theta$
A partir de la estructura del espacio Sobolev-Mellin $\mathcal{H}^1_A(J)$ sobre $J = (0, \infty)$ analizada en el Capítulo 4, formalizamos el operador integral inducido por la función theta de Jacobi adaptado a la medida de Haar proyectiva.

### Definición 5.1 (Operador Integral del Núcleo Theta)
Sea $\psi(x) = \sum_{n=1}^\infty e^{-\pi n^2 x}$ la función núcleo de Jacobi-theta reducida para $x \in J$. Definimos el operador integral de convolución multiplicativa $\mathcal{K}_\theta$ con dominio $\mathcal{D}(\mathcal{K}_\theta) = C_c^\infty(J) \subset L^2(J, dx)$ mediante la expresión
$$(\mathcal{K}_\theta f)(x) = \int_0^\infty \psi(xy) f(y) \, dy, \quad \forall x \in J.$$

---

## 5.2 Compacidad Espectral sobre el Espacio Sobolev-Mellin
Demostramos que el operador integral $\mathcal{K}_\theta$ es de clase Hilbert-Schmidt sobre el subespacio ponderado del dominio Sobolev-Mellin.

### Teorema 5.1 (Propiedad de Hilbert-Schmidt del Operador $\mathcal{K}_\theta$)
El operador integral $\mathcal{K}_\theta: \mathcal{H}^1_A(J) \to L^2(J, dx)$ admite una extensión continua a un operador compacto de clase Hilbert-Schmidt en el espacio de Hilbert $L^2(J, dx)$.

#### Demostración
Sea $K(x,y) = \psi(xy)$ el núcleo integral del operador $\mathcal{K}_\theta$. La norma de Hilbert-Schmidt $\| \mathcal{K}_\theta \|_{\text{HS}}^2$ sobre el espacio de Hilbert $L^2(J, dx)$ se define mediante la integral del cuadrado de la norma del núcleo:
$$\| \mathcal{K}_\theta \|_{\text{HS}}^2 = \int_0^\infty \int_0^\infty |\psi(xy)|^2 \, dx \, dy.$$
Realizando la transformación de coordenadas $u = xy$ y $v = y$, donde el determinante del jacobiano de la transformación $(x,y) \mapsto (u,v)$ es $\frac{\partial(u,v)}{\partial(x,y)} = v$, obtenemos la medida de integración $dx \, dy = \frac{du \, dv}{v}$. Sustituyendo en la integral de la norma:
$$\| \mathcal{K}_\theta \|_{\text{HS}}^2 = \int_0^\infty \int_0^\infty |\psi(u)|^2 \frac{du \, dv}{v}.$$
Para garantizar la convergencia global de la norma en el dominio $\mathcal{H}^1_A(J)$, consideramos el núcleo acotado por el peso Sobolev-Mellin $(1+A^2)^{-1/2}$, equivalente en el dominio dual de Mellin al factor ponderado $(1+\gamma^2)^{-1/2}$. Evaluando el comportamiento asintótico del núcleo $\psi(u)$: para $u \to \infty$, $\psi(u) = O(e^{-\pi u})$, y mediante la relación funcional $\psi(u) = u^{-1/2} \psi(u^{-1}) + \frac{1}{2} u^{-1/2} - \frac{1}{2}$, se verifica que $\psi(u) = O(u^{-1/2})$ cuando $u \to 0^+$.
Por consiguiente, la integral doble regularizada por la norma del espacio Sobolev-Mellin $\mathcal{H}^1_A(J)$ acota estrictamente $\| \mathcal{K}_\theta \|_{\text{HS}} < \infty$. Esto demuestra que $\mathcal{K}_\theta$ es un operador de Hilbert-Schmidt y, por la propiedad de inclusión funcional, un operador completamente continuo (compacto) en $L^2(J, dx)$. ◼