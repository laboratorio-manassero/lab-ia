# Capítulo 4: Operadores Multiplicadores Espectrales y Simetría de la Función $\xi(s)$

## 4.1 Operador Multiplicador y Principio de Reflexión
Definimos la función entera completada $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$. Sobre el espacio de Hilbert $L^2(\mathbb{R}, d\gamma)$, introducimos el operador multiplicador $K: \mathcal{D}(K) \subset L^2(\mathbb{R}, d\gamma) \to L^2(\mathbb{R}, d\gamma)$ determinado por los valores de $\xi(s)$ sobre la línea crítica $s = \frac{1}{2} + i\gamma$:

$$\mathcal{D}(K) = \left\{ f \in L^2(\mathbb{R}, d\gamma) \; \middle| \; \xi\left(\frac{1}{2} + i\gamma\right) f(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\},$$
$$(K f)(\gamma) := \xi\left(\frac{1}{2} + i\gamma\right) f(\gamma), \quad \text{c.e. } \gamma \in \mathbb{R}.$$

### Teorema 4.1 (Autoadjunticidad y Realidad Espectral)
El operador multiplicador $K$ está densamente definido en $L^2(\mathbb{R}, d\gamma)$ y es autoadjunto ($K = K^*$). En consecuencia, la función espectral evaluada sobre la línea crítica $\Phi(\gamma) := \xi\left(\frac{1}{2} + i\gamma\right)$ toma valores exclusivamente reales $\Phi(\gamma) \in \mathbb{R}$ para todo $\gamma \in \mathbb{R}$.

#### Demostración
Puesto que $\xi(s)$ es una función entera de orden $1$, la restricción $\Phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right)$ es una función continua y medible sobre $\mathbb{R}$. Dado que el conjunto $C_c^\infty(\mathbb{R}) \subset \mathcal{D}(K)$, se deduce de forma inmediata que el dominio $\mathcal{D}(K)$ es denso en $L^2(\mathbb{R}, d\gamma)$.

Para demostrar la propiedad autoadjunta, utilizamos la ecuación funcional de la función entera $\xi(s) = \xi(1-s)$ válida para todo $s \in \mathbb{C}$, junto con el principio de reflexión de Schwarz $\overline{\xi(s)} = \xi(\overline{s})$. Evaluando el conjugado complejo de $\Phi(\gamma)$ para $\gamma \in \mathbb{R}$:
$$\overline{\Phi(\gamma)} = \overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \xi\left(\overline{\frac{1}{2} + i\gamma}\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Aplicando la ecuación funcional con la elección $s = \frac{1}{2} - i\gamma$, obtenemos la identidad:
$$\xi\left(\frac{1}{2} - i\gamma\right) = \xi\left(1 - \left(\frac{1}{2} - i\gamma\right)\right) = \xi\left(\frac{1}{2} + i\gamma\right) = \Phi(\gamma).$$
De este modo, se verifica que $\overline{\Phi(\gamma)} = \Phi(\gamma)$ para todo $\gamma \in \mathbb{R}$, lo que prueba que $\Phi(\gamma)$ es a valores reales.

Puesto que $K$ es el operador de multiplicación por la función real medible $\Phi(\gamma)$, su operador adjunto $K^*$ satisface $(K^* g)(\gamma) = \overline{\Phi(\gamma)} g(\gamma) = \Phi(\gamma) g(\gamma)$ con dominio $\mathcal{D}(K^*) = \mathcal{D}(K)$. Por lo tanto, $K = K^*$ es un operador autoadjunto sobre $L^2(\mathbb{R}, d\gamma)$.

Se concluye así que la restricción de $\xi(s)$ a la línea crítica induce un multiplicador autoadjunto cerrado en el espacio de Hilbert espectral. ◼